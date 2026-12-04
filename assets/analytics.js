/* 방문 분석 (Google Analytics 4)
 * - office.js 의 gaId 에 측정 ID(G-로 시작)를 넣으면 켜지고, 비워 두면 아무것도 하지 않습니다.
 * - 이름·연락처·상담 내용·통장 내역·계산 금액은 절대 보내지 않습니다. 보내는 것은 "어떤 기능을 썼는지"뿐입니다.
 * - 쓰는 곳: window.ansimTrack('consult_submit', { method: 'form' })
 */
(function () {
  var id = (window.OFFICE || {}).gaId;
  window.ansimTrack = function () {};
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(s);

  // 허용된 이벤트 이름과 값만 보냄 (개인정보가 섞이지 않게)
  var ALLOWED = { consult_submit: 1, calculator_result: 1, withdrawal_check: 1, chat_open: 1, phone_view: 1 };
  window.ansimTrack = function (name, params) {
    if (!ALLOWED[name]) return;
    var p = {};
    if (params && typeof params.method === 'string') p.method = params.method.slice(0, 20);
    if (params && typeof params.topic === 'string') p.topic = params.topic.slice(0, 30);
    window.gtag('event', name, p);
  };
})();
