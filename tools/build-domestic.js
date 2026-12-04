// 국내 상속 주제 안내 페이지 생성기 (build-guides.js 와 같은 방식)
// 사용법: node tools/build-domestic.js  →  guide/ 아래 페이지를 다시 만듭니다.
// ★ 세법 문장은 국가법령정보센터(law.go.kr) 원문으로 확인한 것만 넣습니다.
//   확인한 조문은 각 페이지 basis 에 적고, 확인한 날짜를 CHECKED 에 적습니다.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://www.xn--hg4bqo16a96d.com'; // www.안심상속.com
const CHECKED = '2026-11-29'; // 법령 원문 최종 확인일
const AUTHOR = { name: '조근열', title: '대표세무사', org: '세무법인대교 WM & Consulting', brand: '안심상속센터' };
const YT_CHANNEL = 'https://www.youtube.com/channel/UCbk_X-7CcC_xv5vH6Hm069A';

// 확인한 법령 판(版)
const LAW = {
  act: '「상속세 및 증여세법」(법률 제21065호, 2026. 1. 2. 시행)',
  dec: '같은 법 시행령(대통령령 제36741호, 2026. 10. 1. 시행)',
  vat: '「부가가치세법 시행령」(대통령령 제36133호, 2026. 4. 1. 시행)',
};

const PAGES = [
  {
    slug: 'pre-death-withdrawal', nav: '사망 전 통장 인출 1년 2억·2년 5억',
    title: '사망 전 통장 인출, 1년 2억·2년 5억이면 상속세? 추정상속재산 기준 정리',
    h1: '돌아가시기 전에 찾은 돈,<br>1년 2억·2년 5억이 기준입니다',
    lead: '돌아가시기 전 1년 안에 2억원, 2년 안에 5억원 이상 빠져나갔는데 쓴 곳이 객관적으로 밝혀지지 않으면 그 돈도 상속받은 것으로 추정합니다. 계산 방법과 소명 요령을 법 조문 그대로 정리했습니다.',
    keywords: ['추정상속재산', '사망 전 인출', '사망 전 예금 인출', '1년 2억 2년 5억', '상속세 사용처 소명', '상속세 통장 조사'],
    video: { id: '0iDNa6H0Srw', title: '돌아가시기 전 2억 미만 인출, 정말 괜찮을까? 추정상속재산 팩트체크', upload: '2026-11-28T19:12:11-08:00' },
    sections: [
      { h: '기준: 재산 종류별 1년 2억원·2년 5억원', html: `<p>돌아가신 분이 재산을 처분해 받은 돈이나 재산에서 인출한 돈이 <b>상속개시일 전 1년 이내 재산 종류별로 2억원 이상</b>, 또는 <b>2년 이내 5억원 이상</b>이고, 용도가 객관적으로 명백하지 않으면 상속받은 것으로 추정해 상속세 과세가액에 넣습니다. 돌아가신 분이 진 빚도 같은 기준(1년 2억원·2년 5억원)으로 봅니다.</p>
<p>재산 종류는 세 가지로 나눕니다.</p>
<ol><li>현금·예금 및 유가증권</li><li>부동산 및 부동산에 관한 권리</li><li>그 밖의 재산</li></ol>
<p class="point">통장마다 따로 보는 것이 아니라, 같은 종류에 속하는 통장·계좌의 인출액을 모두 더해서 봅니다.</p>` },
      { h: '인출액은 이렇게 계산합니다', html: `<p>기간 중 인출한 돈의 합계에서 같은 기간에 다시 예입된 돈의 합계를 뺍니다. 다만 <b>다시 들어온 돈이 그 통장에서 인출했던 돈이 아니면 빼지 않습니다.</b> 월급이나 다른 사람이 보내 준 돈은 빼 주지 않는다는 뜻입니다.</p>` },
      { h: '"용도가 객관적으로 명백하지 않은 경우" 5가지', html: `<ol><li>돈을 받은 거래상대방이 거래증빙이 없어 확인되지 않는 경우</li>
<li>거래상대방이 돈을 받은 사실을 부인하거나, 상대방의 재산 상태로 보아 받은 사실이 인정되지 않는 경우</li>
<li>거래상대방이 돌아가신 분의 특수관계인이고, 사회통념상 지출 사실이 인정되지 않는 경우</li>
<li>그 돈으로 산 다른 재산이 확인되지 않는 경우</li>
<li>돌아가신 분의 연령·직업·경력·소득·재산 상태로 보아 지출 사실이 인정되지 않는 경우</li></ol>` },
      { h: '전부 추정하지는 않습니다: 20%와 2억원', html: `<p>쓴 곳을 밝히지 못한 금액이 <b>인출액의 20%와 2억원 중 적은 금액</b>보다 적으면 추정하지 않습니다. 그 이상이면 못 밝힌 금액에서 그 적은 금액을 뺀 만큼을 추정합니다.</p>
<p class="point">예) 2년 안에 현금·예금에서 6억원이 빠져나갔고 1억원만 쓴 곳을 밝혔다면, 못 밝힌 5억원에서 Min(6억원×20%=1.2억원, 2억원)=1.2억원을 뺀 3.8억원이 추정액이 됩니다.</p>
<p><a href="../../inheritance-check/"><b>▶ 우리 가족 통장으로 바로 계산해 보기 (사망 전 인출 무료 진단)</b></a></p>` },
    ],
    basis: [
      `${LAW.act} 제15조 제1항 제1호·제2호, 제3항`,
      `${LAW.dec} 제11조 제1항 제2호, 제2항 제1호~제5호, 제4항, 제5항`,
      `같은 법 제13조 제1항 (상속인에게 10년 이내 증여한 재산 가산)`,
    ],
    faq: [
      ['1년 2억원 기준은 통장마다 따로 보나요?', '아니요. 재산 종류별 합계로 봅니다. 현금·예금 및 유가증권, 부동산 및 부동산에 관한 권리, 그 밖의 재산으로 나누어 같은 종류의 인출·처분액을 모두 더합니다(상속세 및 증여세법 시행령 제11조 제5항).'],
      ['인출했다가 다시 입금한 돈은 빼고 계산하나요?', '그 통장에서 인출했던 돈이 다시 들어온 경우만 뺍니다. 다른 곳에서 들어온 돈은 빼지 않습니다(시행령 제11조 제1항 제2호).'],
      ['20%와 2억원은 무엇인가요?', '쓴 곳을 밝히지 못한 금액이 인출액의 20%와 2억원 중 적은 금액보다 적으면 추정하지 않고, 그 이상이면 그 적은 금액을 뺀 나머지를 상속재산으로 추정합니다(시행령 제11조 제4항).'],
      ['돌아가시기 전에 생긴 빚도 같은 기준인가요?', '네. 돌아가신 분이 부담한 채무를 합친 금액이 1년 이내 2억원 이상, 2년 이내 5억원 이상이고 용도가 객관적으로 명백하지 않으면 상속받은 것으로 추정합니다(상속세 및 증여세법 제15조 제1항 제2호).'],
    ],
  },
  {
    slug: 'presumed-inheritance-myth', nav: '추정상속재산 오해: 2억 미만이면 괜찮다?',
    title: '사망 전 2억 미만 인출은 괜찮다? 추정상속재산 오해와 사전증여 합산',
    h1: '2억원 미만으로 찾으면 괜찮다?<br>추정상속재산의 흔한 오해',
    lead: '"돌아가시기 전에 2억원까지는 찾아도 된다"는 말은 반만 맞습니다. 기준 금액 아래라도 그 돈이 가족에게 갔다면 추정이 아니라 사전증여로 상속세에 더해질 수 있습니다.',
    keywords: ['추정상속재산 오해', '2억 미만 인출', '사망 전 인출 증여', '사전증여 합산', '상속세 10년 합산', '용도 불분명'],
    video: { id: '0iDNa6H0Srw', title: '돌아가시기 전 2억 미만 인출, 정말 괜찮을까? 추정상속재산 팩트체크', upload: '2026-11-28T19:12:11-08:00' },
    sections: [
      { h: '기준 금액은 "추정"할 수 있는 최소선일 뿐', html: `<p>추정상속재산은 돌아가시기 전 1년 이내 재산 종류별 2억원 이상, 2년 이내 5억원 이상 빠져나갔고 <b>용도가 객관적으로 명백하지 않을 때</b> 상속받은 것으로 "추정"하는 제도입니다. 기준 금액 아래라면 이 추정 규정은 적용되지 않습니다.</p>
<p class="point">하지만 추정 규정이 적용되지 않는다고 세금이 없는 것은 아닙니다. 그 돈이 어디로 갔는지가 핵심입니다.</p>` },
      { h: '그 돈이 가족에게 갔다면: 사전증여 합산', html: `<p>돌아가신 분이 <b>상속개시일 전 10년 이내에 상속인에게 증여한 재산</b>(상속인이 아닌 사람에게는 5년 이내)은 상속세 과세가액에 더합니다. 통장에서 찾은 돈이 자녀 통장으로 들어갔다면 금액이 2억원보다 적어도 용도가 밝혀진 "증여"가 되어 상속세에 합산될 수 있습니다.</p>
<p>이때 그 증여분에 대해 낸 증여세(증여 당시 산출세액)는 일정 한도 안에서 상속세에서 빼 줍니다.</p>` },
      { h: '세무서가 보는 "용도 불분명"', html: `<p>시행령은 용도가 객관적으로 명백하지 않은 경우를 다섯 가지로 정하고 있습니다. 특히 <b>돈을 받은 사람이 가족 등 특수관계인인데 사회통념상 지출이 인정되지 않는 경우</b>, <b>그 돈으로 산 재산이 확인되지 않는 경우</b>가 자주 문제 됩니다. 병원비·간병비·생활비처럼 실제로 쓴 돈은 영수증과 이체 내역으로 남겨 두세요.</p>` },
    ],
    basis: [
      `${LAW.act} 제15조 제1항 제1호`,
      `같은 법 제13조 제1항 제1호·제2호 (10년·5년 이내 증여재산 가산)`,
      `같은 법 제28조 제1항 (가산한 증여재산의 증여세액 공제)`,
      `${LAW.dec} 제11조 제2항`,
    ],
    faq: [
      ['돌아가시기 전에 1억원을 찾았으면 상속세와 상관없나요?', '추정상속재산 기준(1년 2억원·2년 5억원)에는 못 미치지만, 그 돈이 상속인에게 건너갔다면 10년 이내 증여재산으로 상속세 과세가액에 더해질 수 있습니다(상속세 및 증여세법 제13조 제1항).'],
      ['자녀에게 준 돈에 이미 증여세를 냈다면 또 내나요?', '상속세 과세가액에 더하되, 그 재산에 대해 낸 증여세(증여 당시 산출세액)는 정해진 한도 안에서 상속세에서 공제합니다(같은 법 제28조).'],
      ['가족에게 보낸 돈은 모두 증여로 보나요?', '실제로 병원비·생활비 대납처럼 돌아가신 분을 위해 쓴 돈이라면 증빙으로 밝힐 수 있습니다. 다만 받은 사람이 특수관계인인데 지출 사실이 사회통념상 인정되지 않으면 용도 불분명으로 봅니다(시행령 제11조 제2항 제3호).'],
    ],
  },
  {
    slug: 'family-business-shares', nav: '법인 주식으로 물려주기(가업상속공제)',
    title: '부동산 대신 법인 주식으로 상속? 가업상속공제 한도와 요건 정리',
    h1: '부동산 대신 법인 주식으로,<br>가업상속공제를 알아 두세요',
    lead: '돌아가신 분이 10년 이상 경영한 중소·중견기업을 상속하면 가업상속재산가액을 최대 600억원까지 상속세 과세가액에서 공제할 수 있습니다. 다만 상속 후 5년 동안 지켜야 할 조건이 있습니다.',
    keywords: ['가업상속공제', '법인 주식 상속', '가업상속', '가업상속공제 한도', '가업상속 사후관리', '중소기업 상속'],
    video: { id: 'SiNnDNUHooE', title: '자산가는 왜 부동산 대신 법인 주식을 물려줄까? 가업상속 전략', upload: '2026-11-28T19:40:17-08:00' },
    sections: [
      { h: '가업상속공제란', html: `<p>거주자가 돌아가셔서 <b>가업</b>을 상속하는 경우, 가업상속 재산가액에 상당하는 금액을 상속세 과세가액에서 공제합니다. 여기서 가업은 대통령령으로 정하는 <b>중소기업 또는 중견기업</b>으로서 <b>돌아가신 분이 10년 이상 계속하여 경영한 기업</b>을 말합니다. 중견기업 중 직전 3개 과세기간(사업연도) 매출액 평균이 5천억원 이상인 기업은 제외됩니다.</p>` },
      { h: '공제 한도: 경영 기간에 따라 300억·400억·600억원', html: `<div class="tbl"><table><tr><th>돌아가신 분의 경영 기간</th><th>공제 한도</th></tr>
<tr><td>10년 이상 20년 미만</td><td>300억원</td></tr><tr><td>20년 이상 30년 미만</td><td>400억원</td></tr><tr><td>30년 이상</td><td>600억원</td></tr></table></div>
<p>가업이 중견기업이고, 가업을 받는 상속인의 가업 외 상속재산이 그 상속인이 낼 상속세의 일정 배수를 넘으면 공제를 받을 수 없습니다. 공제를 받으려면 가업상속에 해당함을 증명하는 서류를 신고 때 제출해야 합니다.</p>` },
      { h: '상속 후 5년, 이것을 지켜야 합니다', html: `<p>공제를 받은 상속인이 상속개시일부터 5년 안에 정당한 사유 없이 다음에 해당하면, 공제받은 금액 중 일정 비율을 다시 상속세 과세가액에 넣고 이자상당액까지 더해 상속세를 부과합니다.</p>
<ol><li>가업용 자산의 40% 이상을 처분한 경우</li><li>해당 상속인이 가업에 종사하지 않게 된 경우</li><li>주식등을 상속받은 상속인의 지분이 감소한 경우</li><li>5년간 정규직 근로자 수 평균과 총급여액 평균이 모두 상속 전 2개 과세기간 평균의 90%에 못 미치는 경우</li></ol>
<p class="point">공제 금액이 큰 만큼 사후관리도 엄격합니다. 상속 몇 년 전부터 지분 구조, 경영 참여, 고용 계획을 함께 설계하는 것이 중요합니다.</p>` },
    ],
    basis: [
      `${LAW.act} 제18조의2 제1항 제1호~제3호, 제2항, 제3항, 제5항 제1호~제4호`,
    ],
    faq: [
      ['가업상속공제는 얼마까지 받을 수 있나요?', '돌아가신 분이 10년 이상 20년 미만 경영했으면 300억원, 20년 이상 30년 미만이면 400억원, 30년 이상이면 600억원이 한도입니다(상속세 및 증여세법 제18조의2 제1항).'],
      ['아무 법인 주식이나 가업상속공제가 되나요?', '아니요. 대통령령으로 정하는 중소기업 또는 중견기업(직전 3개 과세기간 매출액 평균 5천억원 이상 제외)으로서 돌아가신 분이 10년 이상 계속 경영한 기업이어야 하고, 피상속인·상속인 요건도 갖춰야 합니다(같은 조 제1항·제4항).'],
      ['공제를 받은 뒤 회사를 팔면 어떻게 되나요?', '상속개시일부터 5년 안에 정당한 사유 없이 가업용 자산의 40% 이상을 처분하거나 지분이 줄어드는 등 사후관리 요건을 어기면 공제받은 금액 일부를 다시 과세하고 이자상당액을 더합니다(같은 조 제5항).'],
    ],
  },
  {
    slug: 'rental-business-succession', nav: '고인의 임대사업자 이어받기',
    title: '부모님 상가 임대사업자, 상속 후 사업자등록 정정 순서와 서류',
    h1: '부모님의 임대사업,<br>상속등기 먼저, 사업자 정정은 그다음',
    lead: '돌아가신 분이 상가 등을 임대하고 있었다면, 상속세 신고와 별도로 사업자등록을 상속인 명의로 정정해야 합니다. 법령상 기한과 실무 순서, 준비 서류를 정리했습니다.',
    keywords: ['임대사업자 상속', '사업자등록 정정 상속', '상가 상속 사업자', '상속 대표자 변경', '부가가치세 사업자등록 정정', '상속등기'],
    video: { id: 'jiicQs9fgpg', title: '부모님 상가 물려받았다면? 임대사업자 대표자 변경, 상속등기가 먼저', upload: '2026-11-28T19:40:14-08:00' },
    sections: [
      { h: '법령: 상속으로 명의가 바뀌면 "지체 없이" 정정신고', html: `<p>부가가치세법 시행령은 <b>상속으로 사업자의 명의가 변경되는 경우</b>를 사업자등록 정정 사유로 정하고, 이때 <b>지체 없이</b> 사업자등록 정정신고서를 관할 세무서장(또는 편한 세무서장)에게 제출하도록 하고 있습니다. 홈택스로도 제출할 수 있습니다.</p>` },
      { h: '실무 순서: 상속재산 분할 → 상속등기 → 사업자 정정', html: `<p>세무서는 상속인이 임대 부동산의 새 소유자가 되었는지 확인합니다. 그래서 실무에서는 다음 순서로 진행합니다.</p>
<ol><li>상속인끼리 임대 부동산을 누가 받을지 정합니다(법정분할 또는 협의분할).</li>
<li>상속인 명의로 상속등기를 마칩니다.</li>
<li>등기부를 갖추어 사업자등록 정정신고를 합니다.</li></ol>` },
      { h: '실무에서 함께 내는 서류', html: `<ol><li>사업자등록 정정신고서</li><li>돌아가신 분의 사망진단서</li><li>임대 부동산의 상속재산 분할협의서</li><li>상속인 명의로 상속등기가 된 부동산 등기부</li><li>대표자가 될 상속인의 신분증</li></ol>
<p class="point">세무서마다 요청 서류가 조금씩 다를 수 있으니 미리 확인하세요. 임차인에게 발행할 세금계산서의 공급자가 바뀌므로 정정 시점도 함께 관리해야 합니다.</p>` },
    ],
    basis: [
      `${LAW.vat} 제14조 제1항 제5호 (상속으로 사업자 명의 변경 시 지체 없이 사업자등록 정정신고)`,
    ],
    faq: [
      ['임대사업자 정정신고는 언제까지 해야 하나요?', '부가가치세법 시행령 제14조 제1항 제5호에 따라 상속으로 사업자 명의가 바뀌면 지체 없이 사업자등록 정정신고서를 제출해야 합니다.'],
      ['상속등기 전에 사업자 정정을 할 수 있나요?', '실무에서는 임대 부동산이 상속인 명의로 등기된 등기부를 함께 내기 때문에, 분할 협의와 상속등기를 먼저 마친 뒤 정정하는 것이 일반적입니다.'],
      ['정정신고서에는 누구 이름을 쓰나요?', '실무에서는 인적사항에 종전 사업자(돌아가신 분)를 적고, 정정할 사항에 부동산을 상속받은 상속인의 인적사항을 적습니다. 세무서 안내를 함께 확인하세요.'],
    ],
  },
  {
    slug: 'listed-stock-valuation', nav: '상장주식 상속 평가(전후 2개월 평균)',
    title: '상속받은 상장주식 평가: 사망일 주가가 아니라 전후 2개월 종가 평균',
    h1: '상속받은 상장주식은<br>전후 2개월, 4개월 종가 평균',
    lead: '상장주식은 돌아가신 날 하루의 주가가 아니라 그 전후 각 2개월 동안의 매일 종가 평균으로 평가하고, 이 평균액을 시가로 봅니다.',
    keywords: ['상장주식 상속 평가', '상속 주식 평가', '전후 2개월 평균', '4개월 종가 평균', '상속세 주식', '상장주식 시가'],
    video: { id: '-bYq4QBCYM4', title: '상속받은 상장주식, 상속 당일 주가가 아니라 4개월 평균!', upload: '2026-11-28T19:12:16-08:00' },
    sections: [
      { h: '평가 방법: 평가기준일 전후 각 2개월 종가 평균', html: `<p>유가증권시장·코스닥시장 등에서 거래되는 상장주식은 <b>평가기준일(상속개시일) 이전·이후 각 2개월 동안 공표된 매일의 거래소 최종 시세가액(종가) 평균액</b>으로 평가합니다. 거래실적이 있었는지는 따지지 않습니다.</p>
<ul><li>평가기준일이 공휴일 등 매매가 없는 날이면 그 전날을 기준으로 합니다.</li>
<li>그 기간에 증자·합병 등이 있어 평균액이 부적당하면 대통령령으로 정한 기간의 평균액으로 합니다.</li></ul>` },
      { h: '이 평균액이 곧 "시가"', html: `<p>상속세 재산 평가는 상속개시일 현재 시가가 원칙인데, 상장주식은 법에서 <b>위 평균액을 시가로 본다</b>고 정하고 있습니다. 그래서 돌아가신 날의 종가나, 상속 후 실제로 판 가격보다 이 평균액이 우선합니다.</p>
<p class="point">상속 직후 2개월 이내에 주식을 팔았더라도 상속세는 전후 2개월 평균액으로 계산합니다. 매도 가격과 평균액의 차이로 세금이 달라질 수 있으니 매도 전에 확인하세요.</p>` },
    ],
    basis: [
      `${LAW.act} 제60조 제1항 제1호 (상장주식은 제63조 제1항 제1호 가목의 평가액을 시가로 봄)`,
      `같은 법 제63조 제1항 제1호 가목 (평가기준일 전후 각 2개월 최종 시세가액 평균)`,
    ],
    faq: [
      ['상장주식은 돌아가신 날 주가로 평가하나요?', '아니요. 상속개시일 이전·이후 각 2개월 동안 매일의 종가 평균액으로 평가하고, 이 금액을 시가로 봅니다(상속세 및 증여세법 제60조 제1항 제1호, 제63조 제1항 제1호 가목).'],
      ['상속 후 바로 팔았으면 판 가격으로 신고하면 되나요?', '상장주식은 법에서 전후 2개월 평균액을 시가로 보도록 정하고 있어, 실제 매도 가격이 아니라 그 평균액으로 평가합니다.'],
      ['돌아가신 날이 휴일이면 어떻게 하나요?', '평가기준일이 공휴일 등 매매가 없는 날이면 그 전날을 기준으로 전후 2개월을 계산합니다(같은 법 제63조 제1항 제1호 가목).'],
    ],
  },
];

function summary(a) { return String(a).replace(/^(아니요|아닙니다|네|예)\.\s*/, '').replace(/(였다면|이라면|라면) 네\.\s*/, '$1 '); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function strip(s) { return String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
const dotDate = d => d.replace(/-/g, '. ') + '.';

const PERSON = { '@type': 'Person', '@id': SITE + '/#cho', name: AUTHOR.name, url: SITE + '/#about', jobTitle: AUTHOR.title, alumniOf: { '@type': 'CollegeOrUniversity', name: '서울대학교' }, worksFor: { '@type': 'AccountingService', '@id': SITE + '/#org', name: AUTHOR.brand, url: SITE + '/' }, sameAs: [YT_CHANNEL] };

function render(p) {
  const url = SITE + '/guide/' + p.slug + '/';
  const desc = strip(p.lead);
  const v = p.video;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: strip(p.h1), description: desc, inLanguage: 'ko', datePublished: CHECKED, dateModified: CHECKED, mainEntityOfPage: url,
        keywords: p.keywords.join(', '), author: PERSON, publisher: { '@type': 'Organization', '@id': SITE + '/#org', name: AUTHOR.brand },
        citation: p.basis.map(strip) },
      { '@type': 'VideoObject', name: v.title, description: desc, uploadDate: v.upload, thumbnailUrl: 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg',
        contentUrl: 'https://www.youtube.com/shorts/' + v.id, embedUrl: 'https://www.youtube-nocookie.com/embed/' + v.id, inLanguage: 'ko', author: PERSON },
      { '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: '상속 안내', item: SITE + '/guide/' },
        { '@type': 'ListItem', position: 3, name: p.nav, item: url }] },
    ],
  };
  const related = PAGES.filter(x => x.slug !== p.slug).map(x => `<li><a href="../${x.slug}/">${esc(x.nav)} →</a></li>`).join('');
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<title>${esc(p.title)} | 안심상속센터</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="${esc(p.keywords.join(', '))}">
<meta name="author" content="${AUTHOR.name} ${AUTHOR.title} (${AUTHOR.org})">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg">
<meta property="og:locale" content="ko_KR">
<meta property="article:modified_time" content="${CHECKED}">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="../../assets/guide.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<script src="../../office.js"></script>
<header class="site"><div class="wrap">
  <a class="logo" href="../../"><b data-office="brand">안심상속센터</b><span data-office="name"></span></a>
  <a class="head-tel" href="../../#consult">상담신청</a>
</div></header>

<section class="hero green"><div class="wrap">
  <div class="crumb"><a href="../../">홈</a> › <a href="../">상속 안내</a> › ${esc(p.nav)}</div>
  <h1>${p.h1}</h1>
  <p>${p.lead}</p>
  <div class="tags">${p.keywords.slice(0, 4).map(t => '<span>#' + esc(t) + '</span>').join('')}</div>
</div></section>

<main><div class="wrap">
  <section class="card summary"><h2>한눈에 보기</h2><p>${esc(summary(p.faq[0][1]))}</p>
    <p class="updated">작성 ${AUTHOR.name} ${AUTHOR.title} · ${AUTHOR.org} · <b>최종 확인일 <time datetime="${CHECKED}">${dotDate(CHECKED)}</time></b> (국가법령정보센터 원문 기준)</p></section>

  <section class="card video-card"><h2>1분 영상으로 보기</h2>
    <div class="yt-embed"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}" title="${esc(v.title)}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
    <p class="vt">${esc(v.title)} · <a href="https://www.youtube.com/shorts/${v.id}" target="_blank" rel="noopener">유튜브에서 보기</a></p>
  </section>
${p.sections.map(s => `  <section class="card"><h2>${esc(s.h)}</h2>${s.html}</section>`).join('\n')}

  <section class="card law-basis"><h2>근거 조문</h2><ul>${p.basis.map(b => '<li>' + esc(b) + '</li>').join('')}</ul>
    <p class="updated">국가법령정보센터(law.go.kr) 현행 원문으로 ${dotDate(CHECKED)} 확인했습니다. 이후 법령이 바뀔 수 있습니다.</p></section>

  <section class="card faq"><h2>자주 묻는 질문</h2>
${p.faq.map(([q, a]) => `    <details><summary>${esc(q)}</summary><div class="ans">${esc(a)}</div></details>`).join('\n')}
  </section>

  <div class="cta"><h2>우리 가족 상황에 맞춰 함께 정리해 드립니다</h2>
    <p>서울대학교 출신 세무사와 국세청 출신 세무사가 상속세 신고부터 세무조사 대응까지 함께합니다.</p>
    <div class="row"><a class="a1" href="../../#consult">상담 신청</a><a class="a2" data-chat href="../../#consult">채팅 상담</a></div>
  </div>

  <section class="card related"><h2>함께 보면 좋은 안내</h2><ul>${related}<li><a href="../../inheritance-check/">사망 전 통장 인출 무료 진단 →</a></li><li><a href="../../calculator/">상속세 계산기 →</a></li></ul></section>
  <p class="disclaimer">이 페이지는 일반적인 안내이며 세무 판단을 대신하지 않습니다. 실제 과세 여부와 세액은 사실관계에 따라 달라지므로 신고 전 전문가와 상담하세요.</p>
</div></main>

<footer class="site"><div class="wrap">
  <p><b data-office="brand"></b> · <span data-office="name"></span></p>
  <p>대표 <span data-office="tax"></span> · <span data-office="address"></span> · 전화 <span data-office="phone"></span></p>
  <p>사무소: 세무법인대교 WM &amp; Consulting · 광고 담당: 세무사 조근열</p>
  <p><span data-office="brand"></span>는 세무법인대교의 브랜드입니다. · <a href="../../privacy/">개인정보처리방침</a></p>
</div></footer>
<script src="../../assets/guide.js"></script>
<script src="/assets/analytics.js?v=1" defer></script>
<script src="/assets/chat.js?v=7" defer></script>
</body>
</html>
`;
}

function renderHub() {
  const url = SITE + '/guide/';
  const desc = '상속세 신고 전에 꼭 알아야 할 국내 상속 주제를 근거 조문과 1분 영상으로 정리했습니다. 사망 전 인출, 추정상속재산, 가업상속공제, 임대사업자 상속, 상장주식 평가.';
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: '상속 안내', description: desc, url, inLanguage: 'ko', dateModified: CHECKED, author: PERSON,
      hasPart: PAGES.map(p => ({ '@type': 'Article', headline: p.title, url: SITE + '/guide/' + p.slug + '/' })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '홈', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: '상속 안내', item: url }] },
  ] };
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<title>상속 안내 | 사망 전 인출·추정상속재산·가업상속·상장주식 평가 | 안심상속센터</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="상속 안내 | 안심상속센터">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="ko_KR">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="../assets/guide.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<script src="../office.js"></script>
<header class="site"><div class="wrap">
  <a class="logo" href="../"><b data-office="brand">안심상속센터</b><span data-office="name"></span></a>
  <a class="head-tel" href="../#consult">상담신청</a>
</div></header>
<section class="hero green"><div class="wrap">
  <div class="crumb"><a href="../">홈</a> › 상속 안내</div>
  <h1>신고 전에 꼭 알아야 할<br>상속 이야기</h1>
  <p>${esc(desc)}</p>
</div></section>
<main><div class="wrap">
  <section class="card related"><h2>주제별 안내</h2><ul>${PAGES.map(p => `<li><a href="${p.slug}/">${esc(p.nav)} →</a></li>`).join('')}<li><a href="required-documents/">상속세 준비 서류 안내 →</a></li><li><a href="../intl/">국제상속·해외교민 상속 →</a></li><li><a href="../inheritance-check/">사망 전 통장 인출 무료 진단 →</a></li></ul>
    <p class="updated">작성 ${AUTHOR.name} ${AUTHOR.title} · ${AUTHOR.org} · 최종 확인일 <time datetime="${CHECKED}">${dotDate(CHECKED)}</time></p></section>
  <div class="cta"><h2>우리 가족 상황이 궁금하시면</h2><p>상속 전문 세무사가 직접 상담합니다.</p>
    <div class="row"><a class="a1" href="../#consult">상담 신청</a><a class="a2" data-chat href="../#consult">채팅 상담</a></div></div>
</div></main>
<footer class="site"><div class="wrap">
  <p><b data-office="brand"></b> · <span data-office="name"></span></p>
  <p>대표 <span data-office="tax"></span> · <span data-office="address"></span> · 전화 <span data-office="phone"></span></p>
  <p>사무소: 세무법인대교 WM &amp; Consulting · 광고 담당: 세무사 조근열</p>
  <p><span data-office="brand"></span>는 세무법인대교의 브랜드입니다. · <a href="../privacy/">개인정보처리방침</a></p>
</div></footer>
<script src="../assets/guide.js"></script>
<script src="/assets/analytics.js?v=1" defer></script>
<script src="/assets/chat.js?v=7" defer></script>
</body>
</html>
`;
}

fs.mkdirSync(path.join(ROOT, 'guide'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'guide', 'index.html'), renderHub(), 'utf8');
console.log('생성: guide/index.html');
for (const p of PAGES) {
  const dir = path.join(ROOT, 'guide', p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), render(p), 'utf8');
  console.log('생성: guide/' + p.slug + '/index.html');
}
module.exports = { PAGES, SITE, CHECKED };
