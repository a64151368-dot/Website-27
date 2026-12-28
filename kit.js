/* ═══════════════════════════════════════════════════════════════
   Єдина система портфоліо Сіянко А. В.
   Один файл для всіх сайтів. Він:
   • дає кожному сайту однаковий «паспорт»: позначка, складник методичної системи, результат, докази;
   • показує кнопку «← Портфоліо», коли сайт відкрито окремо (не всередині головного сайту);
   • робить текст читабельним на всіх сайтах: розмір і контраст (розділ «ЧИТАБЕЛЬНІСТЬ»);
   • головний сайт бере звідси ті самі дані для вікон і сторінки «Методична система».
   Щоб змінити текст паспорта — правте лише цей файл.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  var HUB = "https://a64151368-dot.github.io/Website-27/";

  /* Єдині позначки матеріалів */
  var MARKS = {
    A: { t: "Авторський матеріал", c: "#1f7a68", bg: "#e3f4ef" },
    N: { t: "Навчання й участь", c: "#6a46c8", bg: "#efe9fb" },
    D: { t: "Документи", c: "#2f5f9e", bg: "#e6eefa" }
  };

  /* Авторська модель персоналізованого навчання: 4 етапи циклу + педагогічна умова (як в індивідуальній картці, розділ 6) */
  var COMPS = {
    1: { t: "Діагностика", d: "виявлення освітніх потреб: вхідне й вихідне опитування" },
    2: { t: "Персональний маршрут", d: "сайти-навігатори, маршрутні листи, тренажери, віртуальні лабораторії" },
    3: { t: "Тьюторський супровід", d: "Catch-Up: 6 кроків, 9 прийомів, зворотний зв’язок" },
    4: { t: "Ціль і рефлексія", d: "«Я зможу…», самооцінювання, наступний крок" },
    "У": { t: "Умова: психологічна безпека", d: "8 практик, «Гайд учня»" }
  };

  var G = "https://a64151368-dot.github.io/";
  /* Паспорти сайтів. r — результат завжди в одному форматі: показник: було → стало · вибірка · період */
  var SITES = {
    "Profile-site": { t: "Професійний профіль", m: "D", hub: "#m1-1",
      w: "Освіта, кваліфікація, індивідуальна освітня траєкторія, попередній атестаційний лист, сертифікати.",
      ev: [["Реєстр сертифікатів 2022–2027", G + "certificates/"]] },
    "certificates": { t: "Реєстр сертифікатів 2022–2027", m: "D", hub: "#m1-1",
      w: "Сертифікати підвищення кваліфікації за атестаційний період, згруповані за напрямами." },
    "Metodic": { t: "Цифровий інструментарій", m: "A", hub: "#m2-1", k: [1, 2, 4],
      w: "Дев’ять напрямів цифрових засобів, якими реалізується авторська модель персоналізованого навчання: від діагностики й надолуження знань до тренажерів і сайтів-навігаторів.",
      ev: [["Авторська модель «Зона зростання учня»", "https://a64151368-dot.github.io/Website-27/systema.html"]] },
    "My-sites": { t: "Сайти-навігатори", m: "A", hub: "#m2-1", k: [2],
      w: "Мої сайти-навігатори для учнів: маршрут навчання з предмета в одному місці." },
    "Publication": { t: "Публікації", m: "A", hub: "#m2-1",
      w: "15 авторських публікацій на «Всеосвіті» та «На Урок», 2023–2027." },
    "Sila-st": { t: "8 практик безпеки та стійкості", m: "A", hub: "#m2-1", k: ["У"],
      w: "Посібник «8 практик безпеки та стійкості» в інтерактивній формі для учнів." },
    "Catch-Up": { t: "Тьюторинговий Catch-Up у середній школі", m: "A", hub: "#m3-1", k: [3, 1],
      w: "Модель онлайн-заняття з тьюторською групою: тренінг, структура заняття, результати, пакет для колег." },
    "1-Kongres": { t: "Перший конгрес тьюторів", m: "N", hub: "#m3-1", k: [1],
      w: "Київ, 17 червня 2024. Що я взяла з конгресу і як почала діагностику освітніх втрат у своїх класах.",
      r: "Частка початкового рівня в моїх класах: 41,8 % → 0 % · класи, у яких викладаю · 2022–2026" },
    "IV-congres-T": { t: "VI Міжнародний конгрес тьюторингу", m: "N", hub: "#m3-1", k: ["У", 4], nopass: 1,
      w: "Київ, 23 листопада 2024. Тьюторинг як технологія життєстійкості: чотири рішення на уроці, гайд учня, робота з класом і родинами (перші уроки з одним класом від 5 до 9), матеріали для колег." },
    "25-Congres": { t: "Конгрес «Освітній супровід в умовах війни»", m: "N", hub: "#m3-1", k: [4],
      w: "Київ, 17 червня 2025. Ідея «дитині потрібно бачити свій успіх» і як вона працює в олімпіадах." },
    "Prof-and-obmin": { t: "Професійні спільноти та обмін досвідом", m: "A", hub: "#m4-1", top: 1,
      w: "Чим я ділюся з колегами: виступи на педрадах з текстами, керівництво МО, тижні МІФ, батьківський всеобуч." },
    "Prof-spilnota": { t: "Професійні спільноти", m: "N", hub: "#m4-1",
      w: "Спільноти, у яких я навчаюся й працюю: тьюторка з математики в проєкті «Освітній Суп» ГО «Навчай для України» (2024–2026), EduStars Circle, WINWIN EdTech Center, програма стійкості Education Cannot Wait." },
    "Obmin-dosvid": { t: "Обмін досвідом", m: "N", hub: "#m4-1", k: [4, "У"],
      w: "Чотири напрями: міні-EdCamp Dnipro «Сильніші разом» (03.05.2025), асесорка Global Teacher Prize Ukraine (липень 2025), курси «Освіченої ініціативи» (травень 2025), група підтримки освітян «Поруч» (6 зустрічей, 2025) — і що з цього я перенесла на свої уроки.",
      ev: [["Сертифікат ГО «ЕдКемп Україна», 9 год, 0,3 ЄКТС", ""], ["Подяка Global Teacher Prize Ukraine 2025", ""], ["Сертифікати ЮНІСЕФ (PSEA) і «Зрозуміло!»", ""]] }
  };

  var api = { HUB: HUB, MARKS: MARKS, COMPS: COMPS, SITES: SITES };
  api.repoOf = function (url) {
    var m = /a64151368-dot\.github\.io\/([^\/?#]+)/.exec(url || "");
    return m ? m[1] : null;
  };
  api.mark = function (k) {
    var x = MARKS[k];
    return x ? '<span class="pk-mark" style="color:' + x.c + ';background:' + x.bg + '">' + x.t + "</span>" : "";
  };
  api.comps = function (ks) {
    return (ks || []).map(function (k) { return '<span class="pk-comp" title="' + COMPS[k].d + '">' + (typeof k === "number" ? k + " · " : "") + COMPS[k].t + "</span>"; }).join("");
  };
  /* Паспорт у єдиному форматі */
  api.passport = function (s, opts) {
    opts = opts || {};
    if (s.nopass && !opts.back) return ""; /* без рядка-паспорта у вікні головного сайту */
    var h = '<div class="pk-pass">';
    h += '<div class="pk-row">' + api.mark(s.m) + api.comps(s.k) + "</div>";
    if (s.w) h += '<p class="pk-w">' + s.w + "</p>";
    if (s.r) h += '<p class="pk-r"><b>Результат</b> ' + s.r + "</p>";
    if (s.ev && s.ev.length) h += '<p class="pk-ev"><b>Докази</b> ' + s.ev.map(function (e) { return e[1] ? '<a href="' + e[1] + '" target="_blank" rel="noopener">' + e[0] + "</a>" : e[0]; }).join(" · ") + "</p>";
    if (opts.back) h += '<p class="pk-ev"><a class="pk-home" href="' + HUB + (s.hub || "#home") + '">← Повернутися до портфоліо</a></p>';
    return h + "</div>";
  };
  api.CSS =
    ".pk-pass{font:500 14px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif;color:#33415c}" +
    ".pk-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}" +
    ".pk-mark{display:inline-block;padding:3px 10px;border-radius:99px;font:800 12px/1.3 system-ui,sans-serif;letter-spacing:.02em}" +
    ".pk-comp{display:inline-block;padding:3px 10px;border-radius:99px;font:700 12px/1.3 system-ui,sans-serif;color:#7a5a12;background:#fff3d6}" +
    ".pk-w{margin:8px 0 0}.pk-r,.pk-ev{margin:6px 0 0}" +
    ".pk-r b,.pk-ev b{display:inline-block;min-width:76px;font:800 11px/1 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.08em;color:#8a94a8}" +
    ".pk-ev a{color:#2f5f9e;font-weight:700}";
  window.PORTFOLIO = api;

  /* ═══ ЧИТАБЕЛЬНІСТЬ: єдиний розмір і контраст тексту для всіх сайтів ═══
     Орієнтир — 14 пунктів, як у Word: це 18,7 px. Звичайний текст — 14–15 пт,
     короткі позначки-плашки — 12–13 пт. На телефоні — на крок менше, щоб рядки не були закороткі.
     Блідий сірий чи бежевий текст стає темнішим. Великі заголовки не змінюються.
     Щоб змінити розмір, правте лише праві числа (px). */
  var WIDE = [ /* комп'ютер: було → стало */
    [8, 15], [11, 16], [12, 17], [13, 18.7], [14, 18.7], [15, 19], [16, 19.5], [17, 20], [18, 20.5], [20, 21.5], [24, 24.5], [26, 26]
  ];
  var PHONE = [ /* телефон: було → стало */
    [8, 14], [11, 14.5], [12, 15], [13, 17], [15, 17.5], [17, 18.5], [20, 20.5], [22, 22]
  ];
  var SIZES = WIDE, MIN = 16, CONTRAST = 8;
  /* Точкові поправки там, де більшому тексту тісно */
  var TWEAKS = ".dd small{font-size:14px!important;letter-spacing:-.045em;margin-left:-4px;white-space:nowrap}.txt .kicker{white-space:normal!important}" +
    "@media(min-width:761px){.bar nav a{font-size:15.5px!important;padding-left:11px!important;padding-right:11px!important}" +
    "html body header #topnav a{font-size:16px!important;padding-left:10px!important;padding-right:10px!important}" +
    ".cloud-card-count{font-size:15px!important;white-space:nowrap}.plate{font-size:15px!important}}" +
    "@media(max-width:760px){html body header #topnav a{font-size:14.5px!important}.brand-pill{font-size:12px!important}.cloud-card-text{font-size:14px!important;letter-spacing:-.03em}.cloud-card-count{font-size:12.5px!important;white-space:nowrap}.mm-mob,.mm-mob *{min-width:0;overflow-wrap:anywhere}.mm-mob a{white-space:normal!important}.plate{font-size:10px!important}}";
  /* Сторінки портфоліо без kit.js: головний сайт застосовує правило до них, коли відкриває їх у вікні */
  var ALSO = /^\/(Website-27|Stepin|Presentation|Test|SYP|pedagogical-system|intellect)\/|^\/(Math-5|Math-7|Physics-8|InTeractive|Lab-7|Lab-8|Lab-9|Lab-11|Laba-10|K-P|Online-whiteboard|Drobi)\/(index\.html)?$/; /* у навчальних сайтів — лише головні сторінки: ігри й лабораторні не чіпаємо */

  function grow(z) {
    if (z < SIZES[0][0] || z >= SIZES[SIZES.length - 1][0]) return z;
    for (var i = 1; i < SIZES.length; i++) if (z <= SIZES[i][0]) {
      var a = SIZES[i - 1], b = SIZES[i];
      return Math.round((a[1] + (z - a[0]) * (b[1] - a[1]) / (b[0] - a[0])) * 10) / 10;
    }
    return z;
  }
  function growValue(v, rem) {
    if (!v || /^(inherit|initial|unset|revert)/.test(v)) return v;
    var m = /^([\d.]+)(px|rem)$/.exec(v);
    if (m) { var z = m[1] * (m[2] === "rem" ? rem : 1), n = grow(z); return n === z ? v : n + "px"; }
    m = /^([\d.]+)(em|%)$/.exec(v);
    if (m) return m[1] / (m[2] === "%" ? 100 : 1) < 1 ? "max(" + MIN + "px, " + v + ")" : v;
    if (/^(clamp|min|max)\(/.test(v)) return "max(" + MIN + "px, " + v.replace(/([\d.]+)(px|rem)\b/g, function (s, x, u) {
      return grow(x * (u === "rem" ? rem : 1)) + "px"; }) + ")";
    return v;
  }
  function rgb(v) {
    var m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v = (v || "").trim());
    if (m) { var h = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1]; return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
    m = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(v);
    return m ? [+m[1], +m[2], +m[3]] : null;
  }
  function onWhite(c) {
    var l = c.map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 1.05 / (0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2] + 0.05);
  }
  /* Темнішає лише приглушений (сірий, бежевий) текст: яскраві акценти й світлий текст на темному не чіпаємо */
  function darker(v) {
    var c = rgb(v); if (!c) return null;
    var hi = Math.max.apply(0, c), lo = Math.min.apply(0, c), k = onWhite(c);
    if (k < 2.6 || k >= CONTRAST || (hi - lo) / (255 - Math.abs(hi + lo - 255)) > 0.36) return null;
    while (onWhite(c) < CONTRAST) c = c.map(function (x) { return x * 0.96; });
    return "rgb(" + c.map(Math.round).join(", ") + ")";
  }
  function inSvg(doc, sel) {
    if (/\.issue$/.test(sel)) return true; /* кругла печатка-декор: більший напис не вміщується */
    if (/(^|[\s,>])(text|tspan|textPath|svg)\b/.test(sel)) return true;
    try { return [].some.call(doc.querySelectorAll(sel.replace(/::?(before|after|marker|placeholder)/g, "")), function (e) {
      return e.ownerSVGElement && !e.closest("foreignObject") && /^(text|tspan|textPath|g)$/.test(e.localName); }); } catch (x) { return false; }
  }
  function fixRules(doc, rules, rem) {
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i], st = r.style, v, n;
      if (r.media && /^print$/.test(r.media.mediaText)) continue;
      if (st && r.selectorText) {
        v = st.getPropertyValue("font-size");
        if (!v && (n = /(clamp\([^)]*\)|[\d.]+(?:px|rem))/.exec(st.getPropertyValue("font")))) v = n[1]; /* font:900 .72rem var(--f) */
        if (v && (n = growValue(v, rem)) !== v && !inSvg(doc, r.selectorText))
          st.setProperty("font-size", n, st.getPropertyPriority("font-size") || st.getPropertyPriority("font"));
        if ((n = darker(st.getPropertyValue("color")))) st.setProperty("color", n, st.getPropertyPriority("color"));
        if (/:root|^html|^body/.test(r.selectorText)) for (var j = 0; j < st.length; j++)
          if (/^--(ink-?2|ink-soft|muted?|txt|text(-mid|-light)?)$/.test(st[j]) && (n = darker(st.getPropertyValue(st[j])))) st.setProperty(st[j], n);
      }
      if (r.cssRules && r.cssRules.length) fixRules(doc, r.cssRules, rem);
    }
  }
  function readable(doc) {
    var W = doc.defaultView; if (!W || !doc.body) return;
    var rem = parseFloat(W.getComputedStyle(doc.documentElement).fontSize) || 16, did = false;
    var phone = W.innerWidth <= 760; SIZES = phone ? PHONE : WIDE; MIN = phone ? 14 : 16;
    [].forEach.call(doc.styleSheets, function (s) {
      if (s.__pkRead) return;
      try { var rules = s.cssRules; s.__pkRead = true; fixRules(doc, rules, rem); did = true; } catch (e) {} /* шрифти з інших доменів */
    });
    [].forEach.call(doc.querySelectorAll('[style*="font-size"]'), function (e) {
      if (e.__pkRead || e.ownerSVGElement) return; e.__pkRead = true;
      var v = e.style.fontSize, n = growValue(v, rem); if (n !== v) e.style.fontSize = n;
    });
    if (did) W.dispatchEvent(new W.Event("resize"));
  }
  function watch(doc) {
    if (doc.__pkWatch) return; doc.__pkWatch = true;
    var tw = doc.createElement("style"); tw.textContent = TWEAKS; doc.head.appendChild(tw); if (tw.sheet) tw.sheet.__pkRead = true;
    var W = doc.defaultView, queued = false;
    function run() {
      queued = false; readable(doc);
      [].forEach.call(doc.querySelectorAll("iframe"), function (f) {
        if (!f.__pkRead) { f.__pkRead = true; f.addEventListener("load", function () { frame(f); }); }
        frame(f);
      });
    }
    run();
    W.addEventListener("load", run);
    new W.MutationObserver(function () { if (!queued) { queued = true; W.requestAnimationFrame(run); } })
      .observe(doc.documentElement, { childList: true, subtree: true });
  }
  function frame(f) {
    try {
      var d = f.contentDocument; if (!d || !d.body || d.readyState === "loading") return;
      var p = d.location.pathname, a = api.repoOf(d.location.href);
      if (d.location.host === location.host && (SITES[a] || ALSO.test(p))) watch(d);
    } catch (e) {} /* сторонні сайти (Canva, Google) — недоступні */
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { watch(document); }); else watch(document);

  /* ── Сайт відкрито окремо: кнопка «← Портфоліо» і паспорт сторінки ── */
  var repo = api.repoOf(location.href);
  if (!repo || repo === "Website-27" || !SITES[repo]) return;
  var inHub = false;
  try { inHub = window.top !== window && /\/Website-27\//.test(window.top.location.pathname); } catch (e) { inHub = window.top !== window; }
  if (inHub) return; /* усередині головного сайту паспорт показує сам головний сайт */

  var s = SITES[repo];
  function build() {
    if (document.getElementById("pk-bar")) return;
    var st = document.createElement("style");
    st.textContent = api.CSS +
      "#pk-bar{position:fixed;z-index:2147483000;left:max(10px,env(safe-area-inset-left));bottom:max(10px,env(safe-area-inset-bottom));display:flex;gap:6px;align-items:center;font:700 13px/1 system-ui,-apple-system,'Segoe UI',sans-serif}" +
      "#pk-bar a,#pk-bar button{display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:99px;border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.92);color:#15474a;text-decoration:none;cursor:pointer;font:inherit;box-shadow:0 8px 22px -10px rgba(21,71,74,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}" +
      "#pk-bar a:hover,#pk-bar button:hover{background:#fff}" +
      "#pk-pop{position:fixed;z-index:2147483001;left:max(10px,env(safe-area-inset-left));bottom:58px;width:min(420px,calc(100vw - 20px));padding:16px 18px;border-radius:20px;background:#fff;box-shadow:0 24px 60px -24px rgba(21,71,74,.6);border:1px solid #e6ecef}" +
      "#pk-pop[hidden]{display:none}" +
      "#pk-pop h4{margin:0 0 8px;font:700 18px/1.25 Georgia,'Times New Roman',serif;color:#15474a}" +
      "@media print{#pk-bar,#pk-pop{display:none}}" +
      (s.top ? "@media(max-width:700px){#pk-bar{bottom:auto;top:max(10px,env(safe-area-inset-top))}#pk-pop{bottom:auto;top:58px}}" : "");
    document.head.appendChild(st);
    var bar = document.createElement("div");
    bar.id = "pk-bar";
    bar.innerHTML = '<a href="' + HUB + (s.hub || "#home") + '" title="Головний сайт портфоліо">← Портфоліо</a><button type="button" aria-expanded="false" aria-controls="pk-pop">ⓘ Про сторінку</button>';
    var pop = document.createElement("div");
    pop.id = "pk-pop"; pop.hidden = true; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "Паспорт сторінки");
    pop.innerHTML = "<h4>" + s.t + "</h4>" + api.passport(s, { back: true });
    document.body.appendChild(pop); document.body.appendChild(bar);
    var b = bar.querySelector("button");
    b.onclick = function () { pop.hidden = !pop.hidden; b.setAttribute("aria-expanded", String(!pop.hidden)); };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { pop.hidden = true; b.setAttribute("aria-expanded", "false"); } });
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
