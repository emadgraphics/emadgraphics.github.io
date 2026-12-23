/* Paste the IDs here. An empty ID loads nothing. Nothing loads before the visitor accepts. */
var IDS = { meta: "1434090121919397", tiktok: "", snap: "", ga4: "" };

(function () {
  var KEY = "eg-measure", ar = document.documentElement.lang === "ar", on = false;
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  window.egReset = function () { try { localStorage.removeItem(KEY); } catch (e) {} };
  function load(src) { var s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); }
  function queue(name, fnProp) { var q = window[name] = function () { q[fnProp] ? q[fnProp].apply(q, arguments) : q.queue.push(arguments); }; q.queue = []; return q; }

  function start() {
    if (on) return; on = true;
    if (IDS.meta) { var f = queue("fbq", "callMethod"); window._fbq = f; f.push = f; f.loaded = true; f.version = "2.0"; load("https://connect.facebook.net/en_US/fbevents.js"); fbq("init", IDS.meta); fbq("track", "PageView"); }
    if (IDS.snap) { queue("snaptr", "handleRequest"); load("https://sc-static.net/scevent.min.js"); snaptr("init", IDS.snap); snaptr("track", "PAGE_VIEW"); }
    if (IDS.tiktok) {
      window.TiktokAnalyticsObject = "ttq"; var t = window.ttq = window.ttq || [];
      t.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"];
      t.setAndDefer = function (o, m) { o[m] = function () { o.push([m].concat([].slice.call(arguments))); }; };
      t.methods.forEach(function (m) { t.setAndDefer(t, m); });
      var u = "https://analytics.tiktok.com/i18n/pixel/events.js"; t._i = {}; t._i[IDS.tiktok] = []; t._i[IDS.tiktok]._u = u; t._t = {}; t._t[IDS.tiktok] = +new Date(); t._o = {}; t._o[IDS.tiktok] = {};
      load(u + "?sdkid=" + IDS.tiktok + "&lib=ttq"); ttq.page();
    }
    if (IDS.ga4) { window.dataLayer = []; window.gtag = function () { dataLayer.push(arguments); }; load("https://www.googletagmanager.com/gtag/js?id=" + IDS.ga4); gtag("js", new Date()); gtag("config", IDS.ga4); }
  }

  function ask() {
    var b = document.createElement("div"), btn = "font:inherit;font-weight:700;min-height:44px;padding:0 16px;border:1px solid #151515;background:#fff;color:#151515;cursor:pointer;border-radius:0";
    b.setAttribute("role", "region"); b.setAttribute("aria-label", ar ? "الخصوصية" : "Privacy"); b.dir = ar ? "rtl" : "ltr";
    b.style.cssText = "position:fixed;z-index:9998;left:0;right:0;bottom:0;margin:0 auto;max-width:560px;box-sizing:border-box;display:flex;align-items:center;gap:8px;padding:8px 14px;padding-bottom:calc(8px + env(safe-area-inset-bottom));background:#fff;color:#151515;border:1px solid #151515;border-bottom:0;font:500 14px/1.4 'Thmanyah Sans','Mona Sans',system-ui,sans-serif";
    b.innerHTML = '<span style="flex:1">' + (ar ? 'نقيس نتائج الإعلان؟ <a href="/start/privacy/#ar" style="color:inherit;text-decoration:underline">التفاصيل</a>' : 'Can we measure our ads? <a href="/start/privacy/" style="color:inherit;text-decoration:underline">Details</a>') + '</span><button type="button" style="' + btn + '">' + (ar ? "لا" : "No") + '</button><button type="button" style="' + btn + '">' + (ar ? "موافق" : "Yes") + "</button>";
    var k = b.querySelectorAll("button");
    k[0].onclick = function () { save("no"); b.remove(); };
    k[1].onclick = function () { save("yes"); b.remove(); start(); };
    document.body.appendChild(b);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var any = IDS.meta || IDS.tiktok || IDS.snap || IDS.ga4, v = read(), landing = location.pathname.indexOf("/start") === 0;
    if (any && v === "yes") start();
    else if (any && v !== "no" && location.pathname.indexOf("/privacy") < 0) {
      if (landing) ask(); else addEventListener("scroll", ask, { once: true, passive: true });
    }
    /* ?utm_campaign=01 is added to the WhatsApp message as "ref: 01", so each chat shows which ad it came from */
    var ref = (new URLSearchParams(location.search).get("utm_campaign") || "").replace(/[^\w-]/g, "").slice(0, 40);
    document.querySelectorAll("a[data-lang]").forEach(function (a) { a.href += location.search; });
    document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
      if (ref) a.href += encodeURIComponent("\n(ref: " + ref + ")");
      a.addEventListener("click", function () {
        if (!on) return;
        var place = a.getAttribute("data-wa") || "site";
        if (IDS.meta) fbq("track", "Contact", { content_name: place });
        if (IDS.snap) snaptr("track", "CUSTOM_EVENT_1", { description: "whatsapp_" + place });
        if (IDS.tiktok) ttq.track("Contact", { content_name: place });
        if (IDS.ga4) gtag("event", "generate_lead", { method: "whatsapp", place: place, ref: ref, transport_type: "beacon" });
      });
    });
  });
})();
