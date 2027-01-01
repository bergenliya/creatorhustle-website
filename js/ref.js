/* Affiliate links: remembers which affiliate sent this visitor (?ref=code) for 60 days.
   Keeps only the code and the date, in this browser. funnel.js sends the code with the order;
   the course platform decides whether it counts. Nothing here can affect a purchase. */
(function () {
  var KEY = "ch_ref", DAYS = 60, API = "https://learn.creatorhustle.ai/api/funnel/ref-click";
  function read() {
    try {
      var r = JSON.parse(localStorage.getItem(KEY) || "null");
      if (r && r.c && Date.now() - r.t < DAYS * 864e5) return r.c;
      localStorage.removeItem(KEY);
    } catch (e) {}
    return "";
  }
  window.chRef = read;
  var code = "";
  try { code = (new URLSearchParams(location.search).get("ref") || "").trim().toLowerCase(); } catch (e) {}
  if (!/^[a-z0-9-]{6,20}$/.test(code)) return;
  var fresh = read() !== code;
  try { localStorage.setItem(KEY, JSON.stringify({ c: code, t: Date.now() })); } catch (e) {}
  if (fresh) {
    try {
      fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ref: code }), keepalive: true }).catch(function () {});
    } catch (e) {}
  }
})();
