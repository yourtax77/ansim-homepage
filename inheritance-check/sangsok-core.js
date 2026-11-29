/*
 * 상속 통장 분석 공용 규칙 (추정상속재산 검토)
 * 관리: 슈퍼바이저 세션 — 내부 스킬과 안심상속센터 웹 진단 도구가 이 파일 하나를 같이 쓴다.
 * 브라우저(<script>)와 Node(require) 양쪽에서 동작. 외부 통신 없음.
 *
 * 법령 근거 (국가법령정보센터 원문 확인 2026-11-29)
 *  - 상속세 및 증여세법 제15조 제1항 제1호: 처분·인출 금액이 상속개시일 전 1년 이내 재산 종류별 2억원 이상,
 *    2년 이내 재산 종류별 5억원 이상 + 용도가 객관적으로 명백하지 아니한 경우 → 상속받은 것으로 추정
 *    (법률 제21065호, 2026. 1. 2. 시행)
 *  - 같은 법 시행령 제11조 (대통령령 제36741호, 2026. 10. 1. 시행)
 *    ① 2호: 인출금액 = 기간 중 인출 합계 − 기간 중 예입 합계. 단 예입된 금전이 그 통장에서 인출한 금전이 아닌 것은 차감하지 않음
 *    ② 용도가 객관적으로 명백하지 아니한 경우 5가지 (거래상대방 불확인, 수수 부인, 특수관계인 지출, 취득재산 불확인, 연령·소득 대비 불인정)
 *    ④ 미입증금액 < Min(인출금액×20%, 2억원) → 추정 안 함 / 이상 → 미입증금액 − Min(인출금액×20%, 2억원)을 추정
 *    ⑤ 재산 종류: 1. 현금·예금 및 유가증권 2. 부동산 및 부동산에 관한 권리 4. 그 밖의 재산
 *  - 같은 법 제13조 제1항: 상속개시일 전 10년 이내 상속인에게, 5년 이내 상속인 아닌 자에게 증여한 재산 → 과세가액 가산 (참고 표시용)
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.SangsokCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const VERSION = "1.0.0 (2026-11-29)";
  const CATS = {
    cash: { label: "현금·예금 및 유가증권" },
    realestate: { label: "부동산 및 부동산에 관한 권리" },
    other: { label: "그 밖의 재산" },
  };
  const LIMIT = { y1: 200000000, y2: 500000000 }; // 법 제15조①1
  const FLOOR_CAP = 200000000;                     // 영 제11조④2
  const FLOOR_RATE = 0.2;                          // 영 제11조④1
  const DEFAULTS = {
    bigAmount: 10000000,        // 소명 목록에 꼭 올릴 큰 출금 (1천만 원 이상)
    listMin: 1000000,           // 소명 목록 최소 금액 (100만 원 이상)
    redepositDays: 30,          // 같은 금액이 이 기간 안에 다시 들어오면 '재예입 후보'
    nearDeathDays: 90,          // 사망 직전 집중 인출 표시
    cashWords: ["현금", "ATM", "atm", "CD", "자동화기기", "창구출금", "출금"],
  };

  // ---------- 날짜 ----------
  function toDate(v) {
    if (v instanceof Date) return new Date(v.getFullYear(), v.getMonth(), v.getDate());
    if (typeof v === "number") { // 엑셀 일련번호
      const d = new Date(Math.round((v - 25569) * 86400000));
      return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    }
    const s = String(v || "").trim().replace(/[.\/년월]/g, "-").replace(/일/g, "").replace(/\s.*$/, "");
    const m = /^(\d{4})-?(\d{1,2})-?(\d{1,2})/.exec(s) || /^(\d{4})(\d{2})(\d{2})/.exec(s);
    if (!m) return null;
    return new Date(+m[1], +m[2] - 1, +m[3]);
  }
  function minusYears(d, n) { const x = new Date(d); x.setFullYear(x.getFullYear() - n); return x; }
  const ymd = d => d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` : "";
  const num = v => { if (typeof v === "number") return v; const n = Number(String(v || "").replace(/[^\d.-]/g, "")); return isFinite(n) ? n : 0; };

  // 상속개시일 전 N년 이내: (개시일 − N년, 개시일]
  function inWindow(d, death, years) { return d > minusYears(death, years) && d <= death; }

  // ---------- 추정액 계산 (영 제11조④) ----------
  function presumed(total, proven) {
    const unproven = Math.max(0, total - Math.max(0, proven || 0));
    const floor = Math.min(total * FLOOR_RATE, FLOOR_CAP);
    return { total, proven: Math.max(0, proven || 0), unproven, floor, presumed: unproven < floor ? 0 : unproven - floor };
  }

  /**
   * analyze(input)
   * input = {
   *   deathDate: "2026-05-10",
   *   txs: [{ date, out, in, memo, counterparty, account, category: "cash"|"realestate"|"other",
   *           selfTransfer?: bool, redeposit?: bool, proven?: number, provenNote?: string }],
   *   family: ["이름", ...]   // 상속인·가족 이름 (거래상대방 표시용, 선택)
   *   options: { ...DEFAULTS 덮어쓰기 }
   * }
   */
  function analyze(input) {
    const opt = Object.assign({}, DEFAULTS, input.options || {});
    const death = toDate(input.deathDate);
    if (!death) throw new Error("상속개시일(사망일)을 확인할 수 없어요.");
    const family = (input.family || []).map(s => String(s).trim()).filter(Boolean);

    const txs = (input.txs || []).map((t, i) => {
      const d = toDate(t.date);
      return {
        i, date: d, dateStr: ymd(d), out: Math.abs(num(t.out)), in: Math.abs(num(t.in)),
        memo: String(t.memo || ""), counterparty: String(t.counterparty || ""), account: String(t.account || ""),
        category: CATS[t.category] ? t.category : "cash",
        selfTransfer: !!t.selfTransfer, redeposit: !!t.redeposit,
        proven: Math.max(0, num(t.proven)), provenNote: String(t.provenNote || ""), flags: [],
      };
    }).filter(t => t.date);

    const skipped = (input.txs || []).length - txs.length;

    // 재예입 후보: 출금 뒤 redepositDays 안에 같은 계좌로 같은 금액 입금 (사용자가 확인 후 redeposit=true로 확정)
    const outs = txs.filter(t => t.out > 0);
    txs.filter(t => t.in > 0 && !t.redeposit && !t.selfTransfer).forEach(dep => {
      const hit = outs.find(o => o.out === dep.in && o.date <= dep.date && (dep.date - o.date) / 86400000 <= opt.redepositDays && (!dep.account || !o.account || o.account === dep.account));
      if (hit) dep.flags.push("재예입 후보(" + hit.dateStr + " 출금과 같은 금액)");
    });

    // 출금 표시
    const famRe = family.length ? new RegExp(family.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")) : null;
    const nearStart = new Date(death.getTime() - opt.nearDeathDays * 86400000);
    const cpCount = {};
    outs.forEach(o => { const k = o.counterparty || o.memo; if (k) cpCount[k] = (cpCount[k] || 0) + 1; });
    outs.forEach(o => {
      if (o.selfTransfer) { o.flags.push("본인 계좌 간 이체(제외)"); return; }
      if (o.out >= opt.bigAmount) o.flags.push("큰 금액");
      if (opt.cashWords.some(w => o.memo.includes(w))) o.flags.push("현금 인출");
      if (famRe && (famRe.test(o.counterparty) || famRe.test(o.memo))) o.flags.push("가족에게 이체(사전증여 검토)");
      if (o.out >= 1000000 && o.out % 1000000 === 0) o.flags.push("딱 떨어지는 금액");
      if (o.date >= nearStart && o.date <= death) o.flags.push("사망 직전 " + opt.nearDeathDays + "일");
      const k = o.counterparty || o.memo; if (k && cpCount[k] >= 3) o.flags.push("같은 상대 반복(" + cpCount[k] + "회)");
    });

    // 기간·재산 종류별 집계
    const windows = {};
    [["y1", 1], ["y2", 2]].forEach(([key, years]) => {
      windows[key] = {};
      Object.keys(CATS).forEach(cat => {
        const inW = txs.filter(t => t.category === cat && inWindow(t.date, death, years));
        const outSum = inW.filter(t => t.out > 0 && !t.selfTransfer).reduce((s, t) => s + t.out, 0);
        const redep = inW.filter(t => t.in > 0 && t.redeposit && !t.selfTransfer).reduce((s, t) => s + t.in, 0);
        const total = Math.max(0, outSum - redep);
        const proven = inW.filter(t => t.out > 0 && !t.selfTransfer).reduce((s, t) => s + Math.min(t.proven, t.out), 0);
        const over = total >= LIMIT[key];
        windows[key][cat] = Object.assign({ years, limit: LIMIT[key], withdrawn: outSum, redeposited: redep, over }, presumed(total, proven));
        if (!over) windows[key][cat].presumed = 0;
      });
    });

    // 재산 종류별 결론: 1년·2년 중 큰 추정액 (실무상 각각 계산해 큰 금액 적용 — 사용자 확인 필요 항목으로 표시)
    const result = Object.keys(CATS).map(cat => {
      const a = windows.y1[cat], b = windows.y2[cat];
      const pick = a.presumed >= b.presumed ? a : b;
      return { category: cat, label: CATS[cat].label, y1: a, y2: b, presumed: pick.presumed, basis: pick.presumed ? (pick === a ? "1년 이내" : "2년 이내") : "", over: a.over || b.over };
    });

    // 소명이 필요한 출금 목록 (2년 이내)
    const toExplain = outs.filter(o => !o.selfTransfer && inWindow(o.date, death, 2) && o.out >= opt.listMin && o.proven < o.out)
      .sort((x, y) => y.out - x.out)
      .map(o => ({ date: o.dateStr, amount: o.out, unproven: o.out - o.proven, memo: o.memo, counterparty: o.counterparty, account: o.account, category: o.category, flags: o.flags }));

    // 사전증여 참고 (가족 이체, 10년)
    const gifts = famRe ? outs.filter(o => o.flags.some(f => f.startsWith("가족")) && inWindow(o.date, death, 10))
      .map(o => ({ date: o.dateStr, amount: o.out, memo: o.memo, counterparty: o.counterparty })) : [];

    const covered = txs.length ? { from: ymd(new Date(Math.min(...txs.map(t => t.date)))), to: ymd(new Date(Math.max(...txs.map(t => t.date)))) } : null;
    const warnings = [];
    if (covered && toDate(covered.from) > minusYears(death, 2)) warnings.push("통장 내역이 상속개시일 전 2년을 다 덮지 않아요(" + covered.from + "부터). 빠진 기간 자료가 필요해요.");
    if (skipped) warnings.push("날짜를 읽지 못한 행 " + skipped + "개는 뺐어요.");

    return {
      version: VERSION, deathDate: ymd(death), window1: ymd(minusYears(death, 1)), window2: ymd(minusYears(death, 2)),
      covered, result, totalPresumed: result.reduce((s, r) => s + r.presumed, 0), anyOver: result.some(r => r.over),
      toExplain, gifts, warnings,
      notes: [
        "1년 2억·2년 5억은 재산 종류별로 따로 계산합니다(시행령 제11조⑤).",
        "기간 중 다시 들어온 돈은 '그 통장에서 인출했던 돈이 다시 들어온 것'만 뺍니다(시행령 제11조①2). 재예입 후보는 직접 확인 후 표시하세요.",
        "사용처를 증빙으로 밝힌 금액은 빼고, 남은 금액이 Min(인출액 20%, 2억) 이상이면 그 차액이 추정상속재산이 됩니다(시행령 제11조④).",
        "1년·2년 기준이 모두 걸리면 큰 추정액을 보여 줍니다. 최종 적용은 세무사가 판단합니다.",
        "이 결과는 참고용 1차 검토이며 세무 판단을 대신하지 않습니다.",
      ],
    };
  }

  return { VERSION, CATS, LIMIT, analyze, presumed, toDate };
});
