/* ═══════════════════════════════════════════════════════════════
   Єдина система портфоліо Сіянко А. В.
   Один файл для всіх сайтів. Він:
   • дає кожному сайту однаковий «паспорт»: позначка, складник методичної системи, результат, докази;
   • показує кнопку «← Портфоліо», коли сайт відкрито окремо (не всередині головного сайту);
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
      w: "Модель онлайн-заняття з тьюторською групою: тренінг, структура заняття, результати, пакет для колег.",
      r: "Середній результат тьюторської групи 9 кл.: 53,3 % → 71,7 % (+18,3 в. п.) · 18 учнів з обома тестами · 2024/2025" },
    "1-Kongres": { t: "Перший конгрес тьюторів", m: "N", hub: "#m3-1", k: [1],
      w: "Київ, 17 червня 2024. Що я взяла з конгресу і як почала діагностику освітніх втрат у своїх класах.",
      r: "Частка початкового рівня в моїх класах: 41,8 % → 0 % · класи, у яких викладаю · 2022–2026" },
    "IV-congres-T": { t: "VI Міжнародний конгрес тьюторингу", m: "N", hub: "#m3-1", k: ["У", 4], nopass: 1,
      w: "Київ, 23 листопада 2024. Тьюторинг як технологія життєстійкості: чотири рішення на уроці, гайд учня, робота з класом і родинами (перші уроки з одним класом від 5 до 9), матеріали для колег." },
    "25-Congres": { t: "Конгрес «Освітній супровід в умовах війни»", m: "N", hub: "#m3-1", k: [4],
      w: "Київ, 17 червня 2025. Ідея «дитині потрібно бачити свій успіх» і як вона працює в олімпіадах.",
      r: "Онлайн-олімпіади, частка участей з результатом від 80 %: 21 % → 71 % · участі учнів · за два роки" },
    "Prof-and-obmin": { t: "Професійні спільноти та обмін досвідом", m: "A", hub: "#m4-1", top: 1,
      w: "Чим я ділюся з колегами: виступи на педрадах з текстами, керівництво МО, тижні МІФ, батьківський всеобуч." },
    "Prof-spilnota": { t: "Професійні спільноти", m: "N", hub: "#m4-1",
      w: "Спільноти, у яких я навчаюся й працюю: тьюторка з математики в проєкті «Освітній Суп» ГО «Навчай для України» (2024–2026), EduStars Circle, WINWIN EdTech Centre, програма стійкості Education Cannot Wait." },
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
