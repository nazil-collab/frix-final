/* Frix website: builds the page from content.js.
   You shouldn't need to edit this file — change content.js instead. */
(function () {
  var C = window.FRIX || {};
  var brand = C.brand || {}, contact = C.contact || {}, hero = C.hero || {}, story = C.story || {};
  var gallery = C.gallery || {}, branches = C.branches || [], menu = C.menu || {}, cats = menu.categories || [], faqs = C.faqs || [];

  /* works on both pages: a part whose slot is missing on this page just renders into nothing */
  function $(id) { return document.getElementById(id) || document.createElement("div"); }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function get(path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, C); }
  function list(names) {
    if (names.length < 2) return names.join("");
    return names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
  }
  function setText(id, text) { var el = $(id); if (el) el.textContent = text; }

  var names = branches.map(function (b) { return b.name; });
  var NAME = (brand.name || "Frix").toUpperCase();
  var EST = brand.founded || "";

  /* ---------- simple text slots ---------- */
  document.querySelectorAll("[data-text]").forEach(function (el) {
    var v = get(el.getAttribute("data-text"));
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll("[data-upper]").forEach(function (el) {
    el.textContent = String(get(el.getAttribute("data-upper")) || "").toUpperCase();
  });
  if (document.getElementById("hero")) document.title = (brand.name || "Frix") + " — " + (hero.kicker ? hero.kicker + " " : "") + (hero.title || "") + " | " + list(names);

  /* ---------- tickers ---------- */
  document.querySelectorAll("[data-ticker]").forEach(function (el) {
    var words = (el.getAttribute("data-ticker") === "top" ? C.tickerTop : C.tickerBottom) || [];
    var gap = el.getAttribute("data-gap"), sep = el.getAttribute("data-sep");
    var row = words.map(function (w) { return "<span>" + esc(String(w).toUpperCase()) + "</span><span>" + sep + "</span>"; }).join("");
    var copy = '<div style="display: flex; gap: ' + gap + "px; padding-right: " + gap + 'px; white-space: nowrap">' + row + "</div>";
    el.innerHTML = copy + copy;
  });

  /* ---------- hero video ---------- */
  var heroEl = $("hero"), vidEl = $("heroVid"), header = document.querySelector("header");
  var phone = window.matchMedia && window.matchMedia("(max-width: 760px)").matches;
  /* hero video: a short seamless loop (small files), so it starts almost at once and loops
     from the browser's cache. The still image shows underneath until the first frame is ready.
     Slow connections or Data Saver get the lighter phone loop. If the phone blocks autoplay
     (for example iPhone Low Power Mode), it starts on the first touch, tap, scroll or key press. */
  var conn = navigator.connection || {};
  var slowNet = !!(conn.saveData || /(^|-)(2g|3g)$/.test(conn.effectiveType || "") || (conn.downlink && conn.downlink < 5));
  if (hero.poster && heroEl.style) {
    heroEl.style.backgroundImage = "url('" + hero.poster + "')";
    heroEl.style.backgroundSize = "cover";
    heroEl.style.backgroundPosition = "center";
  }
  vidEl.poster = hero.poster || "";
  vidEl.muted = true; vidEl.defaultMuted = true;
  vidEl.loop = true;
  if (vidEl.setAttribute) { vidEl.setAttribute("muted", ""); vidEl.setAttribute("playsinline", ""); vidEl.setAttribute("webkit-playsinline", ""); }
  var vidUrl = ((phone || slowNet) && hero.videoMobile) || hero.video || "";
  function kick() { if (vidEl.play && vidEl.paused && vidEl.src) { var p = vidEl.play(); if (p && p.catch) p.catch(function () {}); } }
  if (vidUrl) { vidEl.src = vidUrl; if (vidEl.load) vidEl.load(); kick(); }
  if (vidEl.addEventListener) {
    ["loadeddata", "canplay"].forEach(function (ev) { vidEl.addEventListener(ev, kick); });
    var userKick = function () { kick(); if (!vidEl.paused) ["touchstart", "touchend", "pointerdown", "click", "keydown", "scroll", "wheel"].forEach(function (ev) { window.removeEventListener(ev, userKick); }); };
    ["touchstart", "touchend", "pointerdown", "click", "keydown", "scroll", "wheel"].forEach(function (ev) { window.addEventListener(ev, userKick, { passive: true }); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) kick(); });
    window.addEventListener("pageshow", kick);
    setTimeout(kick, 600); setTimeout(kick, 3300);
  }
  var h1 = $("heroTitle");
  h1.setAttribute("aria-label", hero.title || "");
  /* a title ending in "Frix" shows the real Frix logo for that word */
  var LOGO = "<svg class=\"vlogo\" viewBox=\"0 0 389.3 142.8\" role=\"img\" aria-label=\"Frix\"><path d=\"M82.9 5.0Q79.5 4.0 75.9 3.6Q72.2 3.2 66.8 3.2Q61.2 3.2 56.9 3.6Q52.5 4.0 51.5 4.5Q50.5 5.0 48.4 5.2Q46.2 5.5 43.5 6.4Q40.8 7.2 36.4 9.1Q32.0 11.0 28.8 13.0Q25.5 15.0 24.6 15.9Q23.8 16.8 22.9 17.1Q22.0 17.5 18.6 20.9Q15.2 24.2 12.5 28.1Q9.8 32.0 8.9 33.6Q8.0 35.2 6.2 39.6Q4.5 44.0 4.5 44.9Q4.5 45.8 3.9 47.5Q3.2 49.2 2.9 51.6Q2.5 54.0 2.1 60.6Q1.8 67.2 2.6 73.9Q3.5 80.5 3.9 81.1Q4.2 81.8 4.5 83.9Q4.8 86.0 6.5 91.4Q8.2 96.8 9.8 99.8Q11.2 102.8 11.4 103.5Q11.5 104.2 13.0 106.8Q14.5 109.2 14.6 109.9Q14.8 110.5 18.1 115.6Q21.5 120.8 23.5 123.2Q25.5 125.8 29.5 129.8Q33.5 133.8 36.0 135.4Q38.5 137.0 39.8 137.4Q41.0 137.8 42.0 138.4Q43.0 139.0 45.8 139.5Q48.5 140.0 50.2 140.0Q52.0 140.0 53.8 139.8Q55.5 139.5 58.0 138.5Q60.5 137.5 62.8 135.5Q65.0 133.5 66.4 130.9Q67.8 128.2 67.9 126.1Q68.0 124.0 67.8 122.8Q67.5 121.5 66.6 119.9Q65.8 118.2 64.8 117.0Q63.8 115.8 61.1 113.9Q58.5 112.0 56.9 110.4Q55.2 108.8 54.0 107.9Q52.8 107.0 49.0 103.2Q45.2 99.5 42.2 95.2Q39.2 91.0 38.8 89.6Q38.2 88.2 38.1 85.1Q38.0 82.0 38.4 79.4Q38.8 76.8 39.6 75.0Q40.5 73.2 42.1 71.5Q43.8 69.8 44.6 69.2Q45.5 68.8 47.9 68.1Q50.2 67.5 53.2 67.5Q56.2 67.5 59.4 68.2Q62.5 69.0 64.6 70.0Q66.8 71.0 69.8 73.0Q72.8 75.0 75.1 76.0Q77.5 77.0 78.9 77.2Q80.2 77.5 83.0 77.4Q85.8 77.2 87.4 76.6Q89.0 76.0 90.5 74.6Q92.0 73.2 93.0 71.1Q94.0 69.0 94.0 65.8Q94.0 62.5 93.5 61.2Q93.0 60.0 91.9 58.2Q90.8 56.5 89.5 55.4Q88.2 54.2 85.1 52.8Q82.0 51.2 80.8 51.1Q79.5 51.0 78.1 50.5Q76.8 50.0 73.6 49.9Q70.5 49.8 67.4 50.0Q64.2 50.2 57.0 51.6Q49.8 53.0 43.6 52.9Q37.5 52.8 36.1 52.2Q34.8 51.8 33.4 50.5Q32.0 49.2 31.6 48.1Q31.2 47.0 31.5 45.5Q31.8 44.0 32.8 42.6Q33.8 41.2 36.1 40.0Q38.5 38.8 41.2 38.6Q44.0 38.5 48.1 39.1Q52.2 39.8 56.1 41.1Q60.0 42.5 61.4 42.6Q62.8 42.8 63.9 43.2Q65.0 43.8 68.0 44.1Q71.0 44.5 76.2 44.4Q81.5 44.2 84.9 43.2Q88.2 42.2 90.4 40.9Q92.5 39.5 94.9 37.1Q97.2 34.8 98.9 32.1Q100.5 29.5 100.6 25.8Q100.8 22.0 100.2 20.0Q99.8 18.0 98.4 15.6Q97.0 13.2 94.5 11.0Q92.0 8.8 89.1 7.4Q86.2 6.0 82.9 5.0Z\" fill=\"#FFFFFF\" fill-rule=\"evenodd\"></path><path d=\"M178.0 8.6Q175.0 7.0 172.6 6.1Q170.2 5.2 168.9 5.0Q167.5 4.8 166.9 4.4Q166.2 4.0 163.1 3.6Q160.0 3.2 155.9 3.2Q151.8 3.2 148.0 3.8Q144.2 4.2 140.1 5.8Q136.0 7.2 132.5 9.2Q129.0 11.2 126.5 13.2Q124.0 15.2 122.0 17.2Q120.0 19.2 117.4 22.6Q114.8 26.0 111.4 32.6Q108.0 39.2 107.8 40.6Q107.5 42.0 106.9 43.2Q106.2 44.5 106.1 45.8Q106.0 47.0 104.6 52.2Q103.2 57.5 102.9 63.1Q102.5 68.8 102.1 70.6Q101.8 72.5 101.6 84.4Q101.5 96.2 102.2 103.5Q103.0 110.8 104.5 116.1Q106.0 121.5 107.9 125.2Q109.8 129.0 112.5 131.9Q115.2 134.8 117.9 136.1Q120.5 137.5 124.8 137.9Q129.0 138.2 132.4 137.9Q135.8 137.5 138.5 136.6Q141.2 135.8 143.0 134.8Q144.8 133.8 146.5 132.4Q148.2 131.0 150.0 128.8Q151.8 126.5 153.0 123.5Q154.2 120.5 154.2 117.9Q154.2 115.2 153.6 113.2Q153.0 111.2 151.1 109.1Q149.2 107.0 147.1 105.9Q145.0 104.8 142.5 102.9Q140.0 101.0 136.1 97.5Q132.2 94.0 130.4 90.9Q128.5 87.8 127.8 85.0Q127.0 82.2 126.9 79.8Q126.8 77.2 127.0 73.1Q127.2 69.0 127.8 67.0Q128.2 65.0 128.4 63.4Q128.5 61.8 129.4 59.5Q130.2 57.2 130.2 56.8Q130.2 56.2 132.1 53.1Q134.0 50.0 135.0 48.9Q136.0 47.8 138.8 45.5Q141.5 43.2 144.0 42.2Q146.5 41.2 150.5 41.1Q154.5 41.0 156.6 42.0Q158.8 43.0 160.0 44.5Q161.2 46.0 162.1 48.8Q163.0 51.5 163.0 53.1Q163.0 54.8 162.4 57.0Q161.8 59.2 161.1 60.5Q160.5 61.8 157.4 64.9Q154.2 68.0 153.1 68.6Q152.0 69.2 150.4 71.0Q148.8 72.8 147.6 74.8Q146.5 76.8 145.9 78.6Q145.2 80.5 145.4 84.6Q145.5 88.8 146.4 91.2Q147.2 93.8 149.1 97.1Q151.0 100.5 153.2 103.4Q155.5 106.2 158.9 109.5Q162.2 112.8 166.8 116.1Q171.2 119.5 176.0 122.0Q180.8 124.5 184.9 126.0Q189.0 127.5 191.6 127.8Q194.2 128.0 197.1 127.4Q200.0 126.8 202.1 125.5Q204.2 124.2 205.2 123.4Q206.2 122.5 207.6 120.0Q209.0 117.5 209.2 114.9Q209.5 112.2 209.4 110.2Q209.2 108.2 208.2 105.6Q207.2 103.0 205.6 101.0Q204.0 99.0 202.1 97.5Q200.2 96.0 198.2 95.1Q196.2 94.2 193.0 93.4Q189.8 92.5 187.1 92.2Q184.5 92.0 183.6 91.5Q182.8 91.0 178.2 89.9Q173.8 88.8 171.5 87.6Q169.2 86.5 168.2 85.2Q167.2 84.0 167.2 82.9Q167.2 81.8 167.9 80.6Q168.5 79.5 173.2 75.5Q178.0 71.5 180.6 68.9Q183.2 66.2 186.2 62.4Q189.2 58.5 191.2 55.0Q193.2 51.5 194.6 46.8Q196.0 42.0 196.0 36.9Q196.0 31.8 194.9 28.0Q193.8 24.2 191.5 20.9Q189.2 17.5 188.0 16.2Q186.8 15.0 183.9 12.6Q181.0 10.2 178.0 8.6Z\" fill=\"#FFFFFF\" fill-rule=\"evenodd\"></path><path d=\"M230.5 45.0Q227.8 45.0 226.5 45.5Q225.2 46.0 223.4 46.2Q221.5 46.5 220.9 47.0Q220.2 47.5 219.1 47.9Q218.0 48.2 216.9 49.1Q215.8 50.0 214.4 52.0Q213.0 54.0 212.8 54.9Q212.5 55.8 212.6 58.6Q212.8 61.5 215.0 66.2Q217.2 71.0 217.4 72.0Q217.5 73.0 220.0 80.2Q222.5 87.5 223.2 90.9Q224.0 94.2 224.4 99.5Q224.8 104.8 224.2 108.8Q223.8 112.8 223.1 114.2Q222.5 115.8 222.2 117.9Q222.0 120.0 222.0 121.8Q222.0 123.5 222.4 125.2Q222.8 127.0 223.6 128.6Q224.5 130.2 226.8 132.4Q229.0 134.5 230.6 135.1Q232.2 135.8 235.6 136.1Q239.0 136.5 244.8 135.1Q250.5 133.8 255.2 131.5Q260.0 129.2 261.5 128.1Q263.0 127.0 264.5 125.4Q266.0 123.8 266.8 122.2Q267.5 120.8 267.6 118.9Q267.8 117.0 267.0 114.6Q266.2 112.2 265.1 110.1Q264.0 108.0 261.0 104.1Q258.0 100.2 252.1 93.6Q246.2 87.0 244.2 83.8Q242.2 80.5 241.8 78.9Q241.2 77.2 241.2 75.2Q241.2 73.2 242.2 70.0Q243.2 66.8 243.2 65.8Q243.2 64.8 244.0 62.0Q244.8 59.2 244.8 56.8Q244.8 54.2 243.9 52.1Q243.0 50.0 241.5 48.6Q240.0 47.2 238.8 46.6Q237.5 46.0 236.6 46.0Q235.8 46.0 234.5 45.5Q233.2 45.0 230.5 45.0Z\" fill=\"#FFFFFF\" fill-rule=\"evenodd\"></path><path d=\"M372.2 5.8Q370.2 4.2 368.6 3.8Q367.0 3.2 364.5 3.2Q362.0 3.2 359.8 3.6Q357.5 4.0 354.6 6.0Q351.8 8.0 350.5 9.6Q349.2 11.2 347.4 15.5Q345.5 19.8 343.5 28.8Q341.5 37.8 341.0 38.9Q340.5 40.0 340.5 40.9Q340.5 41.8 339.8 43.9Q339.0 46.0 338.8 48.2Q338.5 50.5 338.2 51.0Q338.0 51.5 337.4 51.9Q336.8 52.2 336.0 51.5Q335.2 50.8 333.2 45.4Q331.2 40.0 330.8 39.2Q330.2 38.5 330.1 37.8Q330.0 37.0 329.4 36.0Q328.8 35.0 328.4 33.6Q328.0 32.2 325.8 27.2Q323.5 22.2 320.9 18.9Q318.2 15.5 315.2 12.9Q312.2 10.2 310.2 9.0Q308.2 7.8 305.5 6.8Q302.8 5.8 299.1 5.5Q295.5 5.2 294.0 5.5Q292.5 5.8 290.6 6.6Q288.8 7.5 287.2 8.6Q285.8 9.8 284.6 11.0Q283.5 12.2 282.4 14.2Q281.2 16.2 280.4 19.1Q279.5 22.0 279.4 25.9Q279.2 29.8 279.6 31.2Q280.0 32.8 281.1 34.5Q282.2 36.2 284.6 38.4Q287.0 40.5 290.9 42.1Q294.8 43.8 297.6 44.2Q300.5 44.8 302.8 46.1Q305.0 47.5 306.2 48.8Q307.5 50.0 309.6 53.1Q311.8 56.2 313.8 60.2Q315.8 64.2 315.9 65.0Q316.0 65.8 317.4 68.8Q318.8 71.8 318.9 73.1Q319.0 74.5 318.1 75.2Q317.2 76.0 316.4 76.0Q315.5 76.0 314.6 76.5Q313.8 77.0 310.1 78.1Q306.5 79.2 299.9 82.9Q293.2 86.5 289.9 89.4Q286.5 92.2 284.2 94.8Q282.0 97.2 280.4 99.6Q278.8 102.0 277.8 103.9Q276.8 105.8 276.1 108.4Q275.5 111.0 275.4 115.9Q275.2 120.8 276.6 123.9Q278.0 127.0 280.5 129.6Q283.0 132.2 286.1 134.0Q289.2 135.8 290.6 136.0Q292.0 136.2 295.1 136.1Q298.2 136.0 299.9 135.2Q301.5 134.5 303.1 132.8Q304.8 131.0 306.0 128.8Q307.2 126.5 307.4 125.6Q307.5 124.8 308.0 123.8Q308.5 122.8 308.9 120.2Q309.2 117.8 309.9 116.4Q310.5 115.0 312.8 112.0Q315.0 109.0 317.1 106.9Q319.2 104.8 321.5 103.1Q323.8 101.5 324.1 101.5Q324.5 101.5 325.0 102.0Q325.5 102.5 327.5 107.4Q329.5 112.2 332.1 116.4Q334.8 120.5 338.1 124.0Q341.5 127.5 343.9 129.1Q346.2 130.8 349.9 132.2Q353.5 133.8 355.9 134.2Q358.2 134.8 362.6 134.9Q367.0 135.0 369.5 134.4Q372.0 133.8 375.0 132.1Q378.0 130.5 381.0 127.4Q384.0 124.2 384.9 122.4Q385.8 120.5 386.1 118.9Q386.5 117.2 386.4 113.8Q386.2 110.2 385.1 108.0Q384.0 105.8 381.0 103.2Q378.0 100.8 375.2 99.8Q372.5 98.8 371.6 98.1Q370.8 97.5 368.0 96.2Q365.2 95.0 362.0 92.9Q358.8 90.8 357.0 89.4Q355.2 88.0 351.8 84.2Q348.2 80.5 348.2 79.2Q348.2 78.0 349.2 75.1Q350.2 72.2 350.6 71.8Q351.0 71.2 351.1 70.2Q351.2 69.2 352.0 68.1Q352.8 67.0 353.1 65.6Q353.5 64.2 357.4 57.0Q361.2 49.8 362.8 47.8Q364.2 45.8 364.9 44.5Q365.5 43.2 366.5 42.1Q367.5 41.0 369.8 37.4Q372.0 33.8 373.8 30.2Q375.5 26.8 375.9 25.1Q376.2 23.5 376.8 22.6Q377.2 21.8 377.2 16.8Q377.2 11.8 375.8 9.5Q374.2 7.2 372.2 5.8Z\" fill=\"#FFFFFF\" fill-rule=\"evenodd\"></path><circle cx=\"221.8\" cy=\"21.8\" r=\"19.7\" fill=\"#FFD23F\"></circle></svg>";
  var words = String(hero.title || "").split(/\s+/).filter(Boolean);
  if (words.length && /^frix[.!]?$/i.test(words[words.length - 1])) {
    var lead = words.slice(0, -1).join(" ");
    h1.innerHTML = (lead ? '<span class="w wt" aria-hidden="true" style="animation-delay: 3.6s">' + esc(lead) + "</span>" : "") +
      '<span class="w wl" aria-hidden="true" style="animation-delay: 3.85s">' + LOGO + "</span>";
  } else {
    h1.innerHTML = words.map(function (w, i) {
      return '<span class="w" aria-hidden="true" style="animation-delay: ' + (3.6 + i * 0.14).toFixed(2) + 's">' + esc(w) + "</span>";
    }).join(" ");
  }
  setText("heroSub", hero.subtitle || "");
  function stats(arr, size) {
    return (arr || []).map(function (s) {
      return '<div><div style="font-family: \'Space Mono\', monospace; font-size: 12px; letter-spacing: .2em; color: rgba(255,255,255,.7); text-transform: uppercase">' + esc(s.label) +
        '</div><div style="font-family: Anton, sans-serif; font-size: ' + size + 'px; color: #FFD23F; line-height: 1.1; text-transform: uppercase">' + esc(s.value) + "</div></div>";
    }).join("");
  }
  /* the painted intro logo flies into the big Frix logo in the heading */
  function placeIntro() {
    var il = $("ilogo"), lg = document.querySelector(".vtitle .vlogo");
    if (!il || !lg || window.scrollY > 0) return;
    var r = lg.getBoundingClientRect(); if (!r.width) return;
    var vw = window.innerWidth, vh = window.innerHeight;
    var startW = Math.min(vw * 0.8, 600), cx = vw / 2, cy = Math.min(vh / 2, 440);
    var set = function (k, v) { il.style.setProperty(k, v, "important"); };
    set("left", r.left + "px"); set("top", r.top + "px"); set("width", r.width + "px"); set("height", r.height + "px");
    set("--dx", (cx - (r.left + r.width / 2)) + "px"); set("--dy", (cy - (r.top + r.height / 2)) + "px"); set("--s", String(startW / r.width));
  }
  placeIntro();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeIntro);

  /* nav: see-through over the video, blurred blue once the story is reached */
  function navState() {
    header.classList.toggle("solid", !document.getElementById("hero") || heroEl.getBoundingClientRect().bottom <= 60);
  }
  window.addEventListener("scroll", navState, { passive: true });
  window.addEventListener("resize", navState);
  navState();

  /* ---------- menu (one category at a time) ---------- */
  var current = (cats.filter(function (c) { return c.id === menu.defaultCategory; })[0] || cats[0] || {}).id;
  var flip = false;
  function count(c) {
    if (c.groups) return c.groups.reduce(function (n, g) { return n + (g.items || []).length; }, 0);
    return (c.items || []).length;
  }
  function card(item, delay) {
    return '<div class="pop" style="animation-name: ' + (flip ? "pop2" : "pop") + "; animation-delay: " + delay + 'ms">' +
      '<div class="card" style="position: relative; height: 100%; box-sizing: border-box; background: #FFFFFF; border: 2px solid #E3E0D6; border-radius: 22px; padding: 22px 22px 24px">' +
      '<div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px">' +
      '<div style="font-family: Anton, sans-serif; font-size: 22px; line-height: 1.15; color: #0F1E46; letter-spacing: .02em">' + esc(item.name) + "</div>" +
      (menu.showPrices && item.price != null ? '<div style="flex: none; background: #FFD23F; color: #0E2560; font-weight: 700; font-size: 16px; padding: 6px 12px; border-radius: 999px">₹' + esc(item.price) + "</div>" : "") + "</div>" +
      '<div class="bar" style="width: 36px; height: 3px; background: #1D3F94; border-radius: 3px; margin: 14px 0 12px"></div>' +
      (item.description ? '<p style="margin: 0; font-size: 15px; line-height: 1.5; color: #4A5578">' + esc(item.description) + "</p>" : "") +
      (item.bestSeller ? '<div style="display: inline-flex; align-items: center; gap: 6px; margin-top: 14px; background: #1D3F94; color: #FFD23F; font-family: \'Space Mono\', monospace; font-weight: 700; font-size: 12px; letter-spacing: .14em; padding: 6px 12px; border-radius: 6px; transform: rotate(-2deg)">★ BEST SELLER</div>' : "") +
      "</div></div>";
  }
  function grid(items, start) {
    return '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr)); gap: 16px">' +
      items.map(function (it, i) { return card(it, 120 + (start + i) * 50); }).join("") + "</div>";
  }
  function renderTabs() {
    $("tabs").innerHTML = cats.map(function (c) {
      var on = c.id === current;
      return '<button type="button" role="tab" class="tab" data-tab="' + esc(c.id) + '" aria-selected="' + on + '" aria-controls="menuPanel" tabindex="' + (on ? 0 : -1) +
        '" style="font: 700 17px \'DM Sans\', sans-serif; padding: 12px 22px; min-height: 48px; border-radius: 999px; border: 2px solid #1D3F94; cursor: pointer; display: inline-flex; align-items: center; gap: 10px; background: ' +
        (on ? "#1D3F94" : "transparent") + "; color: " + (on ? "#FFD23F" : "#1D3F94") + '">' + esc(c.tab || c.subtitle) +
        '<span style="font-size: 13px; min-width: 22px; padding: 2px 7px; border-radius: 999px; box-sizing: border-box; background: ' + (on ? "#FFD23F" : "#E3E0D6") + "; color: #0E2560\">" + count(c) + "</span></button>";
    }).join("");
  }
  function renderPanel() {
    var c = cats.filter(function (x) { return x.id === current; })[0];
    if (!c) { $("menuPanel").innerHTML = ""; return; }
    var body;
    if (c.groups) {
      var n = 0;
      body = c.groups.map(function (g) {
        var html = (g.name ? '<div style="display: flex; align-items: center; gap: 14px; margin: 0 0 16px"><div style="font-family: Anton, sans-serif; font-size: 26px; color: #1D3F94; letter-spacing: .02em; text-transform: uppercase; white-space: nowrap">' + esc(g.name) + '</div><div style="flex: 1; height: 2px; background: #D9D5C8"></div></div>' : "") + grid(g.items || [], n);
        n += (g.items || []).length;
        return html;
      }).join('<div style="height: 32px"></div>');
    } else {
      body = grid(c.items || [], 0);
    }
    $("menuPanel").setAttribute("aria-label", c.tab || c.subtitle || "");
    $("menuPanel").innerHTML =
      '<div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">' +
      '<div class="pop ph catcard" style="animation-name: ' + (flip ? "pop2" : "pop") + '; flex: 1 1 280px; max-width: 360px; background: #1D3F94; border-radius: 32px; position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; padding: 28px; box-sizing: border-box">' +
      '<div class="hw" style="font-family: \'Gochi Hand\', cursive; color: #FFD23F; line-height: .9; transform-origin: left"><div style="font-size: 58px">' + esc(c.title) + '</div><div style="font-size: 44px; margin-left: 24px">' + esc(c.subtitle) + "</div></div>" +
      (c.note ? '<div style="font-family: \'Space Mono\', monospace; font-size: 14px; letter-spacing: .14em; color: rgba(255,255,255,.85); text-transform: uppercase">' + esc(c.note) + "</div>" : "") +
      "</div>" +
      '<div style="flex: 999 1 520px; min-width: 0">' + body + "</div></div>";
  }
  function choose(id, focus) {
    if (id === current) return;
    current = id; flip = !flip; renderTabs(); renderPanel();
    var btn = document.querySelector('#tabs [data-tab="' + id + '"]');
    if (btn) { if (focus) btn.focus(); if (btn.scrollIntoView) btn.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); }
  }
  $("tabs").addEventListener("click", function (e) {
    var b = e.target.closest("[data-tab]"); if (b) choose(b.getAttribute("data-tab"));
  });
  $("tabs").addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var i = cats.map(function (c) { return c.id; }).indexOf(current);
    i = (i + (e.key === "ArrowRight" ? 1 : cats.length - 1)) % cats.length;
    e.preventDefault(); choose(cats[i].id, true);
  });
  renderTabs(); renderPanel();

  /* ---------- invest page ---------- */
  (function () {
    var inv = C.invest || {}, grid = document.getElementById("investPoints");
    if (!grid) return;
    var num = String(inv.whatsappNumber || (C.contact || {}).phone || "").replace(/\D/g, "");
    var wa = "https://wa.me/" + num + "?text=" + encodeURIComponent(inv.whatsappMessage || "");
    ["investTop", "investBottom"].forEach(function (id) { var a = document.getElementById(id); if (a) a.href = wa; });
    var phone = (C.contact || {}).phone, call = document.getElementById("investCall");
    if (call) { if (phone) { call.href = "tel:" + phone.replace(/[^+\d]/g, ""); call.textContent = "or call " + phone; } else call.style.display = "none"; }
    grid.innerHTML = (inv.points || []).map(function (p, i) {
      return '<div class="invcard rv" style="--d: ' + (i * 0.08) + 's"><div class="invn">0' + (i + 1) + '</div><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + "</p></div>";
    }).join("");
    $("investSteps").innerHTML = (inv.steps || []).map(function (s, i) {
      return '<li class="rv"><span class="sn">' + (i + 1) + '</span><div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + "</p></div></li>";
    }).join("");
  })();

  /* ---------- food carousel (home page) ---------- */
  (function () {
    var items = gallery.items || [], stage = document.getElementById("cfStage");
    if (!stage || !items.length) return;
    var n = items.length, cur = 0, timer = null, paused = false, visible = true;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stage.innerHTML = items.map(function (it, i) {
      return '<figure class="cf-card" data-i="' + i + '" tabindex="-1" aria-label="' + esc(it.name) + '"><img src="' + esc(it.image) + '" alt="' + esc(it.name) + '" loading="' + (i < 3 ? "eager" : "lazy") + '" draggable="false"></figure>';
    }).join("");
    $("cfDots").innerHTML = items.map(function (it, i) {
      return '<button type="button" data-i="' + i + '" aria-label="Show ' + esc(it.name) + '"></button>';
    }).join("");
    var cards = stage.querySelectorAll(".cf-card"), dots = $("cfDots").querySelectorAll("button"), cap = $("cfCap");
    var phone = window.matchMedia("(max-width: 760px)");
    function offset(i) { var d = (i - cur) % n; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d; }
    function layout(drag) {
      var step = phone.matches ? 58 : 66;
      cards.forEach(function (c, i) {
        var d = offset(i) + (drag || 0), a = Math.abs(d);
        c.style.transform = "translate(-50%, -50%) translateX(" + (d * step) + "%) translateZ(" + (-a * 200) + "px) rotateY(" + (-d * 22) + "deg) scale(" + Math.max(0.6, 1 - a * 0.1) + ")";
        c.style.opacity = a > 2.6 ? 0 : a > 1.6 ? Math.max(0, (2.6 - a)) : 1;
        c.style.filter = "brightness(" + Math.max(0.5, 1 - a * 0.25) + ")";
        c.style.zIndex = String(20 - Math.round(a * 4));
        c.style.pointerEvents = a > 2.2 ? "none" : "";
        c.classList.toggle("on", Math.round(offset(i)) === 0 && !drag);
      });
    }
    function caption() {
      var it = items[cur];
      cap.classList.remove("go"); void cap.offsetWidth;
      cap.innerHTML = (it.tag ? '<div class="t">' + esc(it.tag) + "</div>" : "") + '<div class="n">' + esc(it.name) + "</div>";
      cap.classList.add("go");
      dots.forEach(function (b, i) { b.setAttribute("aria-current", i === cur ? "true" : "false"); });
    }
    function go(i) { cur = ((i % n) + n) % n; layout(); caption(); restart(); }
    function restart() {
      clearInterval(timer);
      if (reduce || paused || !visible) return;
      timer = setInterval(function () { go(cur + 1); }, gallery.autoplaySeconds ? gallery.autoplaySeconds * 1000 : 3500);
    }
    $("cfPrev").addEventListener("click", function () { go(cur - 1); });
    $("cfNext").addEventListener("click", function () { go(cur + 1); });
    $("cfDots").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) go(+b.getAttribute("data-i")); });
    var box = $("gallery"), sx = null, moved = 0, w = 1;
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
    });
    box.addEventListener("mouseenter", function () { paused = true; restart(); });
    box.addEventListener("mouseleave", function () { paused = false; restart(); });
    box.addEventListener("focusin", function () { paused = true; restart(); });
    box.addEventListener("focusout", function () { paused = false; restart(); });
    /* drag or swipe: cards follow the finger, then snap */
    stage.addEventListener("pointerdown", function (e) {
      sx = e.clientX; moved = 0; w = (cards[0].offsetWidth || 300) * (phone.matches ? 0.58 : 0.66);
      cards.forEach(function (c) { c.style.transition = "none"; });
      stage.setPointerCapture && stage.setPointerCapture(e.pointerId);
      clearInterval(timer);
    });
    stage.addEventListener("pointermove", function (e) {
      if (sx === null) return;
      moved = (e.clientX - sx) / w;
      layout(Math.max(-1.4, Math.min(1.4, moved)));
    });
    function end(e) {
      if (sx === null) return;
      cards.forEach(function (c) { c.style.transition = ""; });
      var tapped = Math.abs(moved) < 0.06, target = e.target.closest && e.target.closest(".cf-card");
      sx = null;
      if (tapped && target) go(+target.getAttribute("data-i"));
      else if (moved < -0.25) go(cur + Math.max(1, Math.round(-moved)));
      else if (moved > 0.25) go(cur - Math.max(1, Math.round(moved)));
      else go(cur);
    }
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; restart(); }).observe(box);
    if (phone.addEventListener) phone.addEventListener("change", function () { layout(); });
    layout(); caption(); restart();
  })();

  /* ---------- story ---------- */
  function paras(list) {
    return (list || []).map(function (p) {
      var t = typeof p === "string" ? p : (p && p.text) || "", hl = p && typeof p === "object" && p.highlight;
      return "<p" + (hl ? ' class="hl"' : "") + ">" + esc(t) + "</p>";
    }).join("");
  }
  /* every chapter becomes one flowing paragraph; highlighted lines stay inside it, in bold yellow */
  function article(list) {
    var bits = (list || []).map(function (p) {
      var t = typeof p === "string" ? p : (p && p.text) || "", hl = p && typeof p === "object" && p.highlight;
      return hl ? '<strong class="hl">' + esc(t) + "</strong>" : esc(t);
    }).filter(Boolean);
    return bits.length ? "<p>" + bits.join(" ") + "</p>" : "";
  }
  var chs = story.chapters || [], first = chs[0] || { paragraphs: [] };
  var firstParas = (first.paragraphs || []).slice();
  var headline = firstParas.shift();
  setText("storyFirstLabel", first.label || "");
  setText("storyHeadline", first.heading || (typeof headline === "string" ? headline : (headline && headline.text) || ""));
  if (first.heading && headline) firstParas.unshift(headline);
  $("storyIntro").innerHTML = article(firstParas);
  /* the story reads as one article: every chapter's paragraphs follow on, justified */
  $("storyChapters").innerHTML = chs.slice(1).map(function (c) {
    return '<div class="rv">' + article(c.paragraphs) + "</div>";
  }).join("");
  $("storyPeople").innerHTML = (story.people || []).map(function (p) {
    var initial = esc(String(p.name || "?").trim().charAt(0).toUpperCase());
    return '<div class="card" style="display: flex; align-items: center; gap: 18px; background: #FFFFFF; border-radius: 22px; padding: 18px 22px">' +
      '<div style="flex: none; width: 56px; height: 56px; border-radius: 50%; background: #FFD23F; color: #0E2560; display: flex; align-items: center; justify-content: center; font-family: Anton, sans-serif; font-size: 28px">' + initial + "</div>" +
      '<div><div style="font-family: Anton, sans-serif; font-size: 24px; line-height: 1.1; color: #0F1E46; letter-spacing: .02em">' + esc(p.name) + '</div><div style="margin-top: 4px; font-family: \'Space Mono\', monospace; font-size: 13px; letter-spacing: .14em; color: #46527A; text-transform: uppercase">' + esc(p.role) + "</div></div></div>";
  }).join("");
  setText("storyEst", EST ? "EST. " + EST : "");
  if (!EST) $("storyEst").style.display = "none";

  /* ---------- branches & contact ---------- */
  var ICON = {
    pin: '<svg class="pin" aria-hidden="true" width="34" height="42" viewBox="0 0 24 30"><path d="M12 1C6 1 2 5.5 2 11c0 7.5 10 18 10 18s10-10.5 10-18C22 5.5 18 1 12 1z" fill="#1D3F94"></path><circle cx="12" cy="11" r="4" fill="#FFD23F"></circle></svg>',
    clock: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>',
    phone: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"></path></svg>',
    insta: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle></svg>',
    wa: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z"></path><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.2-2.2l.8-1-1-2z"></path></svg>',
    mail: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>'
  };
  function maps(b) { return b.mapsLink || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((brand.name || "Frix") + " " + b.name); }
  function tel(p) { return "tel:" + String(p).replace(/[^\d+]/g, ""); }
  var words = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  setText("locCount", words[branches.length - 1] || String(branches.length));
  setText("locWord", branches.length === 1 ? "spot" : "spots");
  setText("locIntro", "Find " + (brand.name || "Frix") + " in " + list(names) + "." + (branches.length > 1 ? " Pick the one closest to you." : ""));
  $("branches").innerHTML = branches.map(function (b, i) {
    var num = (i + 1 < 10 ? "0" : "") + (i + 1);
    return '<div class="rv"><div class="loc" style="height: 100%; box-sizing: border-box; background-color: #FFFFFF; border: 2px solid #1D3F94; border-radius: 28px; padding: 36px; color: #0F1E46; display: flex; flex-direction: column">' +
      '<div style="display: flex; justify-content: space-between; align-items: flex-start"><div style="font-family: \'Space Mono\', monospace; font-size: 13px; letter-spacing: .2em; color: #3B4A72">OUTLET ' + num + "</div>" + ICON.pin.replace('class="pin"', 'class="pin" style="animation-delay: ' + i * 0.5 + 's"') + "</div>" +
      (b.type ? '<div style="align-self: flex-start; margin-top: 14px; display: inline-flex; align-items: center; gap: 7px; box-sizing: border-box; height: 32px; padding: 0 14px; border-radius: 999px; font-family: \'Space Mono\', monospace; font-weight: 700; font-size: 12px; line-height: 1; letter-spacing: .16em; text-transform: uppercase; ' + (i === 0 ? "background: #FFD23F; border: 2px solid #FFD23F; color: #0E2560" : "background: transparent; border: 2px solid #1D3F94; color: #1D3F94") + '">' + (i === 0 ? '<svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" style="flex: none"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.1L12 17.6 5.7 21.3l1.7-7.1L2 9.5l7.1-.6z" fill="currentColor"></path></svg>' : "") + esc(b.type) + "</div>" : "") +
      '<div style="font-family: Anton, sans-serif; font-size: clamp(44px, 6vw, 64px); line-height: 1.05; color: #1D3F94; margin-top: 18px; overflow-wrap: anywhere">' + esc(b.name) + "</div>" +
      (b.area ? '<div style="font-size: 17px; color: #3B4A72; margin-top: 8px">' + esc(b.area) + "</div>" : "") +
      (b.address ? '<div style="font-size: 16px; line-height: 1.5; color: #0F1E46; margin-top: 16px">' + esc(b.address) + "</div>" : "") +
      (b.hours ? '<div style="display: flex; align-items: center; gap: 8px; font-size: 16px; color: #0F1E46; margin-top: 10px">' + ICON.clock + esc(b.hours) + "</div>" : "") +
      '<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; padding-top: 28px">' +
      '<a class="ibtn btn" href="' + esc(maps(b)) + '" target="_blank" rel="noopener" style="background: #1D3F94; color: #FFFFFF">Get directions <span class="ar">↗</span></a>' +
      (b.phone ? '<a class="ibtn btn" href="' + esc(tel(b.phone)) + '" style="border: 2px solid #1D3F94; color: #1D3F94; background: #FFFFFF">' + ICON.phone + esc(b.phone) + "</a>" : "") +
      "</div></div></div>";
  }).join("");

  var ig = String(contact.instagram || "").replace(/^@/, "").trim();
  var links = [];
  if (ig) links.push({ href: "https://www.instagram.com/" + encodeURIComponent(ig) + "/", label: "@" + ig, icon: ICON.insta, main: true, ext: true });
  if (contact.whatsapp) links.push({ href: "https://wa.me/" + String(contact.whatsapp).replace(/\D/g, ""), label: "WhatsApp", icon: ICON.wa, ext: true });
  if (contact.phone) links.push({ href: tel(contact.phone), label: contact.phone, icon: ICON.phone });
  if (contact.email) links.push({ href: "mailto:" + contact.email, label: contact.email, icon: ICON.mail });
  function linkHTML(l, style) {
    return '<a class="ibtn btn" href="' + esc(l.href) + '"' + (l.ext ? ' target="_blank" rel="noopener"' : "") + ' style="' + style + '">' + l.icon + esc(l.label) + "</a>";
  }
  if (links.length) {
    $("contactBox").style.display = "flex";
    $("contactLinks").innerHTML = links.map(function (l) {
      return linkHTML(l, l.main ? "background: #FFD23F; color: #0E2560" : "border: 2px solid rgba(255,255,255,.7); color: #FFFFFF");
    }).join("");
    $("footFollow").style.display = "flex";
    $("footFollow").innerHTML = '<div style="font-family: \'Space Mono\', monospace; font-size: 12px; letter-spacing: .2em; color: #FFD23F">CONTACT US</div>' +
      links.map(function (l) { return '<a href="' + esc(l.href) + '"' + (l.ext ? ' target="_blank" rel="noopener"' : "") + ' class="nl" style="color: #FFFFFF; width: fit-content; display: inline-flex; align-items: center; gap: 10px; font-weight: 700; min-height: 32px">' + l.icon + esc(l.label) + "</a>"; }).join("");
  }

  /* ---------- footer ---------- */
  $("footOutlets").innerHTML = '<div style="font-family: \'Space Mono\', monospace; font-size: 12px; letter-spacing: .2em; color: #FFD23F">OUTLETS</div>' +
    branches.map(function (b) { return '<a href="' + esc(maps(b)) + '" target="_blank" rel="noopener" class="nl" style="color: #FFFFFF; width: fit-content">' + esc(b.name) + "</a>"; }).join("");
  setText("footCopy", "© " + new Date().getFullYear() + " " + NAME + (EST ? " · EST. " + EST : ""));
  setText("footPlaces", names.map(function (n) { return n.toUpperCase(); }).join(" · "));

  /* ---------- FAQ ---------- */
  var openFaq = 0;
  $("faqs").innerHTML = faqs.map(function (f, i) {
    var open = i === openFaq;
    return '<div class="rv" style="border-bottom: 2px solid #D9D5C8">' +
      '<button type="button" class="q" data-faq="' + i + '" aria-expanded="' + open + '" style="width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 20px; background: none; border: 0; cursor: pointer; padding: 26px 0; text-align: left; font-family: Anton, sans-serif; font-size: clamp(22px, 3vw, 30px); color: #0F1E46; min-height: 48px">' +
      "<span>" + esc(f.question) + "</span>" +
      '<span class="pl" aria-hidden="true" style="flex: none; width: 44px; height: 44px; border-radius: 50%; background: #FFD23F; color: #0E2560; display: flex; align-items: center; justify-content: center; font-size: 28px; font-family: \'DM Sans\', sans-serif; font-weight: 700; transform: ' + (open ? "rotate(135deg)" : "rotate(0deg)") + '">+</span></button>' +
      '<div class="acc" style="grid-template-rows: ' + (open ? "1fr" : "0fr") + '"><div style="overflow: hidden; min-height: 0"><p style="margin: 0; padding: 0 64px 28px 0; font-size: 18px; line-height: 1.6; color: #3B4A72">' + esc(f.answer) + "</p></div></div></div>";
  }).join("");
  $("faqs").addEventListener("click", function (e) {
    var b = e.target.closest("[data-faq]"); if (!b) return;
    var i = +b.getAttribute("data-faq"); openFaq = openFaq === i ? -1 : i;
    document.querySelectorAll("#faqs [data-faq]").forEach(function (btn) {
      var o = +btn.getAttribute("data-faq") === openFaq;
      btn.setAttribute("aria-expanded", o);
      btn.querySelector(".pl").style.transform = o ? "rotate(135deg)" : "rotate(0deg)";
      btn.nextElementSibling.style.gridTemplateRows = o ? "1fr" : "0fr";
    });
  });

  /* ---------- phone menu ---------- */
  var menuBtn = $("menuBtn");
  function setMenu(open) {
    header.classList.toggle("navopen", open);
    document.documentElement.classList.toggle("menuopen", open);
    if (open && window.innerWidth <= 760) setTimeout(function () { var c = document.getElementById("menuClose"); if (c) c.focus(); }, 300);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!header.classList.contains("navopen")); });
  /* the boxed button on the phone hero opens the same menu */
  var heroMenuBtn = document.getElementById("heroMenuBtn");
  if (heroMenuBtn) heroMenuBtn.addEventListener("click", function () { setMenu(true); });
  $("mobileMenu").addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  /* drawer: close button, tap on the dimmed page, and focus handling */
  var menuClose = document.getElementById("menuClose");
  if (menuClose) menuClose.addEventListener("click", function () { setMenu(false); menuBtn.focus(); });
  header.addEventListener("click", function (e) { if (e.target === header && header.classList.contains("navopen")) setMenu(false); });
  header.addEventListener("keydown", function (e) { if (e.key === "Escape") { setMenu(false); menuBtn.focus(); } });
  window.addEventListener("resize", function () { if (window.innerWidth > 760) setMenu(false); });

  /* ---------- replay the painted intro when the logo is clicked ---------- */
  var logoBtn = $("logoBtn");
  if (logoBtn) logoBtn.addEventListener("click", function () {
    ["intro", "ilogo"].forEach(function (id) {
      var el = $(id), clone = el.cloneNode(true);
      el.parentNode.replaceChild(clone, el);
    });
  });
})();
