/* Unitree RobotSkills — homepage behaviour
   1. starfield that strolls, then disperses completely on scroll
   2. bilingual copy (zh / en)
   3. film gallery + lightbox
   4. skill index with hover preview
*/

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── 1. copy ─────────────────────────────────────────── */

  var I18N = {
    en: {
      "nav.film": "Launch film",
      "nav.films": "Films",
      "nav.skills": "Skills",
      "nav.system": "System",
      "hero.kicker": "UNITREE · THE OFFICIAL OPEN-SOURCE SKILL LIBRARY",
      "hero.sub": "Connect a skill to your agent and the robot does the work — painting, board games, cooking, tidying a room. No data collection, no model training.",
      "hero.scroll": "Scroll",
                  "hero.s3": "training",
      "launch.label": "Launch film",
      "launch.title": "The robot skill framework, now open source",
      "launch.caption": "11 December 2026, Hangzhou. Unitree open-sources RobotSkills — executable, composable robot skills, handed to every agent.",
      "launch.slate": "Full launch film",
      "launch.play": "Full launch film",
      "launch.cap": "Full launch film",
      "intro.eyebrow": "Open-source robot skill framework",
      "intro.sub": "One skill library, every robot",
      "intro.docs": "Skill format",
      "intro.lead": "Unitree RobotSkills is Unitree's official open-source robot skill library. With a Unitree robot and a skill plugged into Codex, Claude Code or any agent, the robot paints, plays board games and tidies a room — no data collection, no model training.",
                        "stats.robots": "robot platforms",
                  "films.label": "All films",
      "films.title": "Real robots, real tasks",
      "films.desc": "Every clip is a real-machine run. Hover to preview, click for the full film.",
      "filter.all": "All",
      "skills.label": "Skill library",
      "skills.title": "One task, one skill",
      "skills.desc": "Open any row to read that skill's SKILL.md on GitHub. Hover for a preview from the real robot.",
      "skills.col.task": "Task",
      "skills.col.id": "Skill",
      "skills.col.robot": "Robot",
      "skills.col.model": "Model",
      "skills.note": "End-to-end hardware validation of the six R1-D household skills is still in progress.",
      "count.films": "{n} films · {t} task types · each film listed once",
      "sum.total": "<b>{s}</b> skills cover <b>{t}</b> task types on <b>{r}</b> robots",
      "sum.shared": "<b>{n}</b> skill shared by several robots",
      "sum.shared.sub": "{names} — one skill, {robots}",
      "sum.split": "<b>{n}</b> task types with one skill per robot",
      "sum.split.sub": "{names} — {k} skills",
      "sum.single": "<b>{n}</b> task types on a single robot",
      "sum.single.sub": "{k} skills, one robot each",
      "note.shared": "One skill · runs on {n} robots",
      "note.split": "One skill per robot · see also {ids}",
      "system.label": "System",
      "system.title": "Models and harnesses reason at the top, RobotSkills orchestrates in the middle, R1‑D, R1‑7a and G1‑D execute below.",
      "qs.title": "Three steps",
      "qs.a": "Clone the repository, or sparse-checkout a single skill.",
      "qs.b": "Hand the skill directory to an agent; it reads from SKILL.md.",
      "qs.c": "The agent drives the robot step by step until the task is done.",
      "h.title": "Watch it run in the harness",
      "h.cap": "r17a-bathroom-tidy — workflow editor / live dashboard",
      "footer.mission": "Our goal: give AI agents the ability to act in the physical world — step by step, one robot skill at a time.",
      "footer.conv": "Conventions",
      "lb.close": "Close"
    },
    zh: {
      "nav.film": "发布影片",
      "nav.films": "全部影片",
      "nav.skills": "技能库",
      "nav.system": "系统",
      "hero.kicker": "UNITREE · 官方开源技能库",
      "hero.sub": "把技能接到你的 agent，机器人自己动手：画画、下棋、做饭、收拾房间。不采数据，不训模型。",
      "hero.scroll": "向下滚动",
                  "hero.s3": "训练",
      "launch.label": "发布影片",
      "launch.title": "机器人技能框架，正式开源",
      "launch.caption": "2026 年 12 月 11 日，杭州。宇树科技正式开源 Unitree RobotSkills —— 把可执行、可组合的机器人技能，交到每一个 agent 手中。",
      "launch.slate": "完整版发布影片",
      "launch.play": "完整版发布影片",
      "launch.cap": "完整版发布影片",
      "intro.eyebrow": "开源机器人技能框架",
      "intro.sub": "一个技能库，所有机器人",
      "intro.docs": "技能规范",
      "intro.lead": "Unitree RobotSkills 是宇树官方开源的机器人技能库。只要你有一台宇树机器人，把这里的技能接入 Codex、Claude Code 等 Agent，机器人就能完成绘画、下棋、整理桌面等任务，不需要采集数据，也不需要训练模型。",
                        "stats.robots": "机器人平台",
                  "films.label": "全部影片",
      "films.title": "真实机器人，真实任务",
      "films.desc": "每一段都来自真机验证。悬停预览，点击播放完整影片。",
      "filter.all": "全部",
      "skills.label": "技能库",
      "skills.title": "一个任务，一个技能",
      "skills.desc": "点开任意一行，读取该技能在 GitHub 上的 SKILL.md。悬停可预览真机画面。",
      "skills.col.task": "任务",
      "skills.col.id": "技能",
      "skills.col.robot": "机器人",
      "skills.col.model": "模型",
      "skills.note": "六项 R1-D 家务技能的端到端硬件验证仍在进行中。",
      "count.films": "共 {n} 段影片 · 覆盖 {t} 类任务 · 每个任务只列一次",
      "sum.total": "<b>{s}</b> 个技能，覆盖 <b>{t}</b> 类任务、<b>{r}</b> 款机器人",
      "sum.shared": "<b>{n}</b> 个技能多款机器人通用",
      "sum.shared.sub": "{names} —— 一个技能，{robots} 都能跑",
      "sum.split": "<b>{n}</b> 类任务按机器人各有一个技能",
      "sum.split.sub": "{names} —— 共 {k} 个技能",
      "sum.single": "<b>{n}</b> 类任务只支持一款机器人",
      "sum.single.sub": "共 {k} 个技能，各对应一款机器人",
      "note.shared": "一个技能 · {n} 款机器人通用",
      "note.split": "按机器人分技能 · 另见 {ids}",
      "system.label": "系统",
      "system.title": "模型与 harness 在上层推理，RobotSkills 在中间编排，R1‑D、R1‑7a、G1‑D 在下面执行。",
      "qs.title": "三步运行",
      "qs.a": "克隆仓库，或用稀疏检出只拿一个技能。",
      "qs.b": "把技能目录交给 agent，从 SKILL.md 读起。",
      "qs.c": "agent 逐步操作机器人，直到任务完成。",
      "h.title": "在 harness 里看它跑",
      "h.cap": "r17a-bathroom-tidy — 工作流编辑器 / 实时看板",
      "footer.mission": "我们的目标：让 AI agent 在物理世界里动手 —— 一步一步，一个技能一个技能地实现。",
      "footer.conv": "技能规范",
      "lb.close": "关闭"
    }
  };

  var STORE_KEY = "rs-lang-v2";  // v2: English became the default; older saved choices are ignored
  // English by default; a visitor's own choice from the toggle is remembered.
  var lang = "en";

  try {
    var saved = localStorage.getItem(STORE_KEY);
    if (saved === "en" || saved === "zh") lang = saved;
  } catch (e) { /* private mode */ }

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function applyLang(next, rerender) {
    lang = next;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.documentElement.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (I18N[lang] && Object.prototype.hasOwnProperty.call(I18N[lang], key)) {
        el.textContent = I18N[lang][key];
      }
    });

    /* a sentence-long section title gets a smaller size than a short one */
    document.querySelectorAll(".section-title").forEach(function (el) {
      var long = (el.textContent || "").length > 30;
      el.classList.toggle("is-long", long);
    });

    var label = document.getElementById("lang-label");
    if (label) label.textContent = lang === "zh" ? "EN" : "中文";

    /* docs always open on GitHub, so the links work from github.io and from a local copy alike */
    var DOCS = {
      readme: { zh: "README.zh.md", en: "README.md" },
      conv: { zh: "docs/skill-conventions.zh.md", en: "docs/skill-conventions.md" }
    };
    document.querySelectorAll("a[data-doc]").forEach(function (a) {
      var doc = DOCS[a.getAttribute("data-doc")];
      if (doc) a.setAttribute("href", REPO + "/blob/main/" + doc[lang === "zh" ? "zh" : "en"]);
    });

    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }

    if (cosmos) cosmos.relabel();
    if (rerender) { renderFilms(); renderSkills(); }
  }

  /* ── 2. sky ───────────────────────────────────────────── */

  var scatter = { started: false, at: 0 };

  function announceScatter() {
    if (scatter.started) return;
    scatter.started = true;
    scatter.at = performance.now();
    document.body.classList.add("is-scattered");
  }

  var scatterTimer = setTimeout(announceScatter, reduceMotion ? 60 : 2400);

  /* 2a. the drifting star field */

  (function starfield() {
    var canvas = document.getElementById("starfield");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");

    var stars = [];
    var anchors = [];
    var w = 0, h = 0, dpr = 1;
    var targetP = 0, p = 0;
    var pointerX = -9999, pointerY = -9999;
    var running = false;
    var start = performance.now();

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

    function build() {
      var count = Math.min(1400, Math.max(220, Math.round((w * h) / 1500)));
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          z: 0.22 + Math.random() * 0.9,
          r: 0.35 + Math.random() * 1.25,
          vx: (Math.random() - 0.5) * 0.05,
          vy: (Math.random() - 0.5) * 0.05,
          phase: Math.random() * Math.PI * 2,
          speed: 0.3 + Math.random() * 1.1
        });
      }
      anchors = stars.filter(function () { return Math.random() < 0.045; }).slice(0, 110);
    }

    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      draw(performance.now(), true);
    }

    function draw(now, still) {
      var time = still ? 0 : now - start;
      var eased = p * p;
      var cx = w / 2;
      var cy = h * 0.46;
      var reach = Math.max(w, h) * 1.35;
      var fade = Math.pow(1 - p, 1.4);

      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var sx = s.x + s.vx * time + Math.cos(time * 0.00016 * s.speed + s.phase) * 14 * s.z;
        var sy = s.y + s.vy * time + Math.sin(time * 0.0002 * s.speed + s.phase) * 18 * s.z;

        if (!still) {
          var pdx = sx - pointerX;
          var pdy = sy - pointerY;
          var pd2 = pdx * pdx + pdy * pdy;
          if (pd2 < 19600 && pd2 > 0.01) {
            var pdist = Math.sqrt(pd2);
            var force = (1 - pdist / 140) * 26;
            sx += (pdx / pdist) * force;
            sy += (pdy / pdist) * force;
          }
          if (pointerX !== -9999) {
            sx += ((pointerX - cx) / cx) * -6 * s.z;
            sy += ((pointerY - cy) / cy) * -6 * s.z;
          }
        }

        var dx = sx - cx;
        var dy = sy - cy;
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        sx += (dx / dist) * eased * reach * s.z;
        sy += (dy / dist) * eased * reach * s.z;

        if (sx < -40 || sx > w + 40 || sy < -40 || sy > h + 40) continue;

        var twinkle = 0.55 + 0.45 * Math.sin(time * 0.0016 * s.speed + s.phase);
        var alpha = fade * twinkle * (0.25 + 0.75 * s.z);
        if (alpha <= 0.012) continue;

        ctx.beginPath();
        ctx.arc(sx, sy, s.r * s.z * (1 + p * 0.6), 0, Math.PI * 2);
        ctx.fillStyle = "rgba(242,239,231," + alpha.toFixed(3) + ")";
        ctx.fill();
      }

      if (fade > 0.05) {
        for (var a = 0; a < anchors.length; a++) {
          var A = anchors[a];
          var ad = Math.hypot(A.x - cx, A.y - cy) || 1;
          var ax = A.x + A.vx * time + ((A.x - cx) / ad) * eased * reach * A.z;
          var ay = A.y + A.vy * time + ((A.y - cy) / ad) * eased * reach * A.z;
          for (var b = a + 1; b < anchors.length; b++) {
            var B = anchors[b];
            var bd = Math.hypot(B.x - cx, B.y - cy) || 1;
            var bx = B.x + B.vx * time + ((B.x - cx) / bd) * eased * reach * B.z;
            var by = B.y + B.vy * time + ((B.y - cy) / bd) * eased * reach * B.z;
            var ldx = ax - bx, ldy = ay - by;
            var l2 = ldx * ldx + ldy * ldy;
            if (l2 < 16900) {
              var la = (1 - Math.sqrt(l2) / 130) * 0.16 * fade;
              if (la > 0.01) {
                ctx.beginPath();
                ctx.moveTo(ax, ay);
                ctx.lineTo(bx, by);
                ctx.strokeStyle = "rgba(242,239,231," + la.toFixed(3) + ")";
                ctx.lineWidth = 0.6;
                ctx.stroke();
              }
            }
          }
        }
      }
    }

    function loop(now) {
      running = true;
      p += (targetP - p) * 0.075;
      if (Math.abs(targetP - p) < 0.0005) p = targetP;
      draw(now, false);
      if (document.hidden) { running = false; return; }
      requestAnimationFrame(loop);
    }

    function onScroll() {
      var span = Math.max(320, window.innerHeight * 0.92);
      targetP = clamp(window.scrollY / span, 0, 1);
      if (!running) requestAnimationFrame(loop);
    }

    window.addEventListener("resize", function () {
      clearTimeout(resize._t);
      resize._t = setTimeout(resize, 150);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", function (e) {
      pointerX = e.clientX;
      pointerY = e.clientY;
    }, { passive: true });
    window.addEventListener("pointerleave", function () { pointerX = pointerY = -9999; });

    resize();
    onScroll();

    if (reduceMotion) {
      targetP = 0; p = 0;
      draw(performance.now(), true);
    } else {
      requestAnimationFrame(loop);
    }
  })();

  /* 2b. the cosmos: every film assembled into one wall, then fully spread out */

  var cosmos = (function initCosmos() {
    var stage = document.getElementById("cosmos");
    if (!stage) return null;

    /* Mandarin re-cuts repeat an English film, so the wall skips them */
    var items = FILMS.map(function (f, i) {
      return {
        poster: f.poster,
        video: f.video,
        label: f.task,
        sub: f.robot + " · " + f.model,
        action: i,
        zh: f.lang === "zh"
      };
    }).filter(function (item) { return !item.zh; }).concat((typeof HERO_EXTRA !== "undefined" ? HERO_EXTRA : []).map(function (x) {
      return { poster: x.poster, video: null, label: x.task, sub: x.robot, action: -1 };
    }));

    /* a different wall on every visit: shuffle the order, and start the spread-out sequence at a random point.
       Both are fixed for this page load, so a resize keeps every tile where it was. */
    for (var si = items.length - 1; si > 0; si--) {
      var sj = Math.floor(Math.random() * (si + 1));
      var tmp = items[si]; items[si] = items[sj]; items[sj] = tmp;
    }
    var spreadSeed = 1 + Math.floor(Math.random() * 5000);

    var tiles = items.map(function (item, i) {
      var el = document.createElement(item.action >= 0 ? "button" : "div");
      el.className = "star-tile";
      if (el.tagName === "BUTTON") el.type = "button";
      el.setAttribute("tabindex", item.action >= 0 ? "0" : "-1");
      el.innerHTML =
        '<span class="star-inner">' +
          '<img alt="" loading="lazy" decoding="async">' +
        '</span>' +
        '<span class="star-cap mono"><b>' + String(i + 1).padStart(2, "0") + "</b><span></span></span>";
      var img = el.querySelector("img");
      img.addEventListener("load", function () { el.classList.add("is-loaded"); });
      img.src = item.poster;
      var data = { el: el, item: item, x: 0, y: 0, sx: 0, sy: 0, w: 0, h: 0, od: 0, tw: 0, th: 0, p: 0 };
      el.addEventListener("pointerenter", function () { hit(data); });
      el.addEventListener("pointerleave", function () { unhit(data); });
      if (item.action >= 0) {
        el.addEventListener("click", function () { openLightbox(item.action); });
      }
      stage.appendChild(el);
      return data;
    });

    var vw = 0, vh = 0, base = 120, pointerX = -9999, pointerY = -9999;
    var start = performance.now();
    var targetP = 0, p = 0;
    var raf = null;
    var hot = null;

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
    function smooth(t) { return t * t * (3 - 2 * t); }
    function halton(i, b) {
      var f = 1, r = 0;
      while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); }
      return r;
    }

    function textZone() {
      var line = document.querySelector(".hero-title .line");
      var word = line ? line.querySelector(".word") : null;
      var kicker = document.querySelector(".hero-kicker");
      var sub = document.querySelector(".hero-sub");
      var top = document.querySelector(".hero-top");
      if (!line || !word) return null;
      var lr = line.getBoundingClientRect();
      /* measure the text itself: the kicker and sub are full-width blocks,
         and their boxes would mark the whole hero as off-limits */
      function inkRect(el) {
        if (!el) return lr;
        var range = document.createRange();
        range.selectNodeContents(el);
        var r = range.getBoundingClientRect();
        return r.width ? r : el.getBoundingClientRect();
      }
      var kr = kicker ? inkRect(kicker) : lr;
      var sr = sub ? inkRect(sub) : lr;
      var tr = top ? top.getBoundingClientRect() : lr;
      var idx = line ? line.querySelector(".hero-index") : null;
      /* the stage is fixed and the hero scrolls: measure as if at the top
         of the page, or a re-layout while scrolled squeezes every tile up */
      var sy = window.scrollY || 0;
      return {
        x1: Math.min(kr.left, lr.left) - 12,
        x2: Math.max(kr.right, sr.right, lr.left + word.offsetWidth,
          (idx ? idx.getBoundingClientRect().right : 0)) + 16,
        y1: Math.min(tr.bottom + 12, kr.top - 14) + sy,
        y2: sr.bottom + 14 + sy
      };
    }

    function layout() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      stage.style.height = vh + "px";

      /* the whole constellation lives in a centered 80% frame of the screen */
      var frameW = vw * (vw < 760 ? 0.94 : 0.8);
      var frameH = vh * (vw < 760 ? 0.94 : 0.8);
      var fx = (vw - frameW) / 2;
      var fy = (vh - frameH) / 2;

      base = (vw < 640 ? 104 : clamp(140, frameW * 0.088, 220)) * 1.5;
      var gap = Math.round(base * 0.16);
      var margin = vw < 640 ? 12 : 28;

      /* the wall */
      var cols = vw < 640 ? 3 : Math.max(3, Math.min(tiles.length, Math.round((frameW - margin * 2 + gap) / (base + gap))));
      var rows = Math.ceil(tiles.length / cols);
      var tw = (frameW - margin * 2 - (cols - 1) * gap) / cols;
      var th = tw * 9 / 16;

      /* narrow screens: the wall must not swallow the whole hero */
      if (vw < 760) {
        var fitTh = (vh * 0.6 - (rows - 1) * gap) / rows;
        if (fitTh > 0 && th > fitTh) {
          th = fitTh;
          tw = th * 16 / 9;
        }
      }

      var gw = cols * tw + (cols - 1) * gap;
      var gh = rows * th + (rows - 1) * gap;
      var gx = fx + (frameW - gw) / 2;
      var gy = fy + (frameH - gh) / 2;

      tiles.forEach(function (d, i) {
        d.tw = tw;
        d.th = th;
        d.x = gx + (i % cols) * (tw + gap);
        d.y = gy + Math.floor(i / cols) * (th + gap);
        d.od = Math.hypot(d.x - vw / 2, d.y - vh / 2);
      });

      /* where each one ends up once the wall comes apart:
         fill the frame between the top line and the hero footer,
         never on top of the headline */
      var zone = textZone();
      var topLine = document.querySelector(".hero-top");
      var footLine = document.querySelector(".hero-foot");
      var scrollY0 = window.scrollY || 0;
      var topLimit = topLine ? topLine.getBoundingClientRect().bottom + scrollY0 + 16 : 96;
      var bottomLimit = footLine ? footLine.getBoundingClientRect().top + scrollY0 - 16 : vh - 40;
      bottomLimit = Math.min(bottomLimit, vh - 24);
      if (bottomLimit < topLimit + 160) bottomLimit = topLimit + 160;
      var minDist = base * 0.42;

      tiles.forEach(function (d, i) {
        var v = halton(i + spreadSeed, 3);
        d.w = base * (0.72 + 1.15 * Math.pow(v, 1.7));
        d.depth = clamp(0.35 + 0.9 * v, 0.35, 1.25);
        d.phase = Math.random() * Math.PI * 2;
        d.speed = 0.3 + Math.random() * 0.9;
        d.rot = (Math.random() - 0.5) * 4;

        var x = fx + frameW * 0.5, y = (topLimit + bottomLimit) * 0.5;
        for (var tries = 0; tries < 90; tries++) {
          var u = halton(i + spreadSeed + 17 * tries, 2);
          var vv = halton(i + spreadSeed + 17 * tries, 3);
          x = fx + frameW * (0.02 + 0.96 * u);
          y = topLimit + (bottomLimit - topLimit - d.w * 0.56) * (0.02 + 0.96 * vv);
          if (!zone) break;
          var cxh = x + d.w / 2;
          var cyh = y + d.w * 0.28;
          var onType = cxh > zone.x1 - 8 && cxh < zone.x2 + 8 && cyh > zone.y1 - 8 && cyh < zone.y2 + 8;
          if (!onType) break;
        }
        d.sx = x;
        d.sy = y;
      });

      /* keep them apart */
      function settle(passes, minY) {
        for (var pass = 0; pass < passes; pass++) {
          for (var a = 0; a < tiles.length; a++) {
            for (var b = a + 1; b < tiles.length; b++) {
              var A = tiles[a], B = tiles[b];
              var dx = B.sx - A.sx, dy = B.sy - A.sy;
              var dist = Math.hypot(dx, dy) || 0.01;
              var want = (A.w + B.w) * 0.5 + minDist * 1.4;
              if (dist < want) {
                var push = (want - dist) * 0.5;
                dx /= dist; dy /= dist;
                A.sx -= dx * push; A.sy -= dy * push;
                B.sx += dx * push; B.sy += dy * push;
              }
            }
          }
          tiles.forEach(function (d) {
            d.sx = clamp(d.sx, fx + 8, fx + frameW - d.w - 8);
            d.sy = clamp(d.sy, Math.max(minY, topLimit), bottomLimit - d.w * 0.56);
          });
        }
      }

      settle(10, 8);

      settle(10, topLimit);
      settle(6, topLimit);

      /* clear the headline last, so nothing drifts back over the type */
      if (zone && vw >= 760) {
        tiles.forEach(function (d) {
          var cxh = d.sx + d.w / 2;
          var cyh = d.sy + d.w * 0.28;
          if (cxh > zone.x1 && cxh < zone.x2 && cyh > zone.y1 && cyh < zone.y2) {
            if (zone.x2 + d.w + 12 < fx + frameW) {
              d.sx = Math.min(zone.x2 + 12, fx + frameW - d.w - 8);
            } else if (zone.y2 + d.w * 0.56 + 12 < bottomLimit) {
              d.sy = zone.y2 + 10;
            } else {
              d.sy = Math.max(topLimit, zone.y1 - d.w * 0.62);
            }
          }
        });
      }

      /* narrow screens keep a soft, even field behind the type */

      if (reduceMotion) {
        tiles.forEach(function (d) {
          d.el.style.width = d.w + "px";
          d.el.style.transform = "translate3d(" + d.sx + "px," + d.sy + "px,0)";
          d.el.style.opacity = "0.85";
          d.el.style.zIndex = Math.round(d.w);
        });
      } else {
        frame(performance.now());
      }
    }

    function frame(now) {
      raf = null;
      if (document.hidden) return;

      var t = now - start;
      p += (targetP - p) * 0.07;
      if (Math.abs(targetP - p) < 0.0005) p = targetP;

      var scattering = scatter.started;
      var sAll = scattering ? easeOut(clamp((now - scatter.at - 120) / 1500, 0, 1)) : 0;

      for (var i = 0; i < tiles.length; i++) {
        var d = tiles[i];
        var intro = clamp((t - 120 - d.od * 0.35) / 700, 0, 1);
        var ie = smooth(intro);
        var s = easeOut(clamp((now - scatter.at - 120 - d.od * 0.2) / 1500, 0, 1));
        if (!scattering) s = 0;

        var w = d.tw * (1 - s) + d.w * s;
        var x = d.x * (1 - s) + d.sx * s;
        var y = d.y * (1 - s) + d.sy * s;

        var driftX = Math.sin(t * 0.00018 * d.speed + d.phase) * 16 * d.depth * s;
        var driftY = Math.cos(t * 0.00014 * d.speed + d.phase) * 20 * d.depth * s;
        var push = p * p * 420 * d.depth;
        var cx = vw / 2, cy = vh / 2;
        var vx = x + driftX - cx, vy = y + driftY - cy;
        var len = Math.hypot(vx, vy) || 1;

        x += driftX + (vx / len) * push;
        y += driftY + (vy / len) * push;

        var alpha;
        if (!scattering) {
          alpha = ie * 0.92;
        } else {
          alpha = ie * (0.36 + 0.5 * Math.min(1, d.depth / 1.2)) * (1 - p * 1.6);
          if (vw < 760) alpha *= 0.42;
          if (alpha < 0) alpha = 0;
          if (i === hot) alpha = Math.max(alpha, 0.9);
        }

        d.el.style.width = (w * (1 + p * 0.3)).toFixed(1) + "px";
        d.el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
        d.el.style.opacity = alpha.toFixed(3);
        d.el.style.zIndex = String(i === hot ? 40 : Math.round(w));
      }

      var keepGoing = !reduceMotion && (!scattering || p < 0.98);
      if (keepGoing || pointerX !== -9999) raf = requestAnimationFrame(frame);
    }

    function kick() {
      if (!raf && !reduceMotion) raf = requestAnimationFrame(frame);
    }

    function hit(d) {
      if (hot !== null) unhit(tiles[hot]);
      hot = tiles.indexOf(d);
      d.el.classList.add("is-hot");
    }

    function unhit(d) {
      d.el.classList.remove("is-hot");
      if (hot !== null && tiles[hot] === d) hot = null;
    }

    window.addEventListener("resize", function () {
      clearTimeout(layout._t);
      layout._t = setTimeout(layout, 160);
    });

    window.addEventListener("scroll", function () {
      targetP = clamp(window.scrollY / Math.max(320, vh * 0.9), 0, 1);
      kick();
    }, { passive: true });

    window.addEventListener("pointermove", function (e) {
      pointerX = e.clientX;
      pointerY = e.clientY;
    }, { passive: true });

    function relabel() {
      tiles.forEach(function (d) {
        d.el.querySelector(".star-cap span").textContent = d.item.label[lang] || d.item.label.en;
      });
    }

    layout();
    relabel();
    kick();

    return { relabel: relabel, kick: kick };
  })();

  function tr(key) {
    var dict = I18N[lang] || I18N.en;
    return dict[key] != null ? dict[key] : (I18N.en[key] != null ? I18N.en[key] : key);
  }
  function fill(text, vars) {
    return text.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }

  /* ── 3. films ─────────────────────────────────────────── */

  var grid = document.getElementById("film-grid");
  var currentFilter = "all";

  function filmName(f) { return f.task[lang] || f.task.en; }

  /* the gallery lists each film once; Mandarin re-cuts of the same
     task are not shown as separate cards */
  var GALLERY = FILMS.map(function (f, i) { return { film: f, index: i }; })
    .filter(function (entry) { return entry.film.lang !== "zh"; });

  function renderFilms() {
    if (!grid) return;
    var html = GALLERY.map(function (entry) {
      var f = entry.film, i = entry.index;
      return (
        '<button class="film-card" type="button" data-index="' + i + '"' +
        ' data-robot="' + f.robot + '"' +
        ' aria-label="' + filmName(f) + ' — ' + f.robot + '">' +
          '<span class="card-media">' +
            '<img src="' + f.poster + '" alt="" loading="lazy" decoding="async">' +
            '<video muted loop playsinline preload="none" data-src="' + f.video + '"></video>' +
            '<span class="card-play" aria-hidden="true">▶</span>' +
          '</span>' +
          '<span class="card-meta">' +
            '<span class="card-idx mono">' + String(i + 1).padStart(2, "0") + '</span>' +
            '<span class="card-title">' + filmName(f) + '</span>' +
            '<span class="card-tag mono"><b>' + f.robot + '</b> · ' + f.model + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join("");
    grid.innerHTML = html;
    applyFilter(currentFilter);

    var note = document.getElementById("film-count");
    if (note) {
      var taskTypes = {};
      GALLERY.forEach(function (e) { taskTypes[e.film.task.en] = 1; });
      note.textContent = fill(tr("count.films"), {
        n: GALLERY.length, t: Object.keys(taskTypes).length
      });
    }
  }

  function applyFilter(filter) {
    currentFilter = filter;
    if (!grid) return;
    grid.querySelectorAll(".film-card").forEach(function (card) {
      var ok = filter === "all" || card.getAttribute("data-robot") === filter;
      card.classList.toggle("is-hidden", !ok);
    });
  }

  document.querySelectorAll(".filters .chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".filters .chip").forEach(function (c) {
        c.classList.remove("is-on");
        c.setAttribute("aria-selected", "false");
      });
      chip.classList.add("is-on");
      chip.setAttribute("aria-selected", "true");
      applyFilter(chip.getAttribute("data-filter"));
    });
  });

  if (grid) {
    grid.addEventListener("click", function (e) {
      var card = e.target.closest(".film-card");
      if (!card) return;
      openLightbox(Number(card.getAttribute("data-index")));
    });

    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion;

    grid.addEventListener("pointerover", function (e) {
      if (!canHover) return;
      var card = e.target.closest(".film-card");
      if (!card || card === grid._hoverCard) return;
      if (grid._hoverCard) stopCard(grid._hoverCard);
      grid._hoverCard = card;
      var video = card.querySelector("video");
      if (!video) return;
      if (!video.src) video.src = video.getAttribute("data-src");
      var attempt = video.play();
      if (attempt && attempt.catch) attempt.catch(function () {});
      video.classList.add("is-live");
    });

    grid.addEventListener("pointerout", function (e) {
      var card = e.target.closest(".film-card");
      if (!card) return;
      if (e.relatedTarget && card.contains(e.relatedTarget)) return;
      stopCard(card);
      if (grid._hoverCard === card) grid._hoverCard = null;
    });

    function stopCard(card) {
      var video = card.querySelector("video");
      if (!video) return;
      video.pause();
      try { video.currentTime = 0; } catch (err) { /* not loaded */ }
      video.classList.remove("is-live");
    }
  }

  /* ── 4. lightbox ──────────────────────────────────────── */

  var lightbox = document.getElementById("lightbox");
  var lbVideo = document.getElementById("lb-video");
  var lbTitle = document.getElementById("lb-title");
  var lbSub = document.getElementById("lb-sub");
  var lastFocus = null;

  function openLightbox(index) {
    var film = FILMS[index];
    if (!film || !lightbox) return;
    lastFocus = document.activeElement;
    lbVideo.src = film.video;
    lbTitle.textContent = filmName(film);
    lbSub.textContent = film.robot + " · " + film.model;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var attempt = lbVideo.play();
    if (attempt && attempt.catch) attempt.catch(function () {});
    document.getElementById("lb-close").focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lbVideo.pause();
    lbVideo.removeAttribute("src");
    lbVideo.load();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (lightbox) {
    document.getElementById("lb-close").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
  }

  /* ── 5. skills ────────────────────────────────────────── */

  var table = document.getElementById("skill-table");
  var floatBox = null;
  var floatVideo = null;
  var floatLabel = null;

  function skillRobots(sk) {
    return sk.robot.split("/").map(function (r) { return r.trim(); });
  }

  function robotChips(sk) {
    return skillRobots(sk).map(function (r) {
      return '<i class="rchip rchip-' + r.toLowerCase().replace(/[^a-z0-9]/g, "") + '">' + r + '</i>';
    }).join("");
  }

  /* how each skill relates to its task: shared by several robots,
     split into one skill per robot, or tied to a single robot */
  function skillCoverage() {
    var byTask = {};
    SKILLS.forEach(function (sk) {
      (byTask[sk.task.en] = byTask[sk.task.en] || []).push(sk);
    });
    var kinds = {};
    SKILLS.forEach(function (sk) {
      kinds[sk.id] = skillRobots(sk).length > 1 ? "shared"
        : byTask[sk.task.en].length > 1 ? "split" : "single";
    });
    return { byTask: byTask, kinds: kinds };
  }

  function renderSkillSummary(cov) {
    var box = document.getElementById("skill-summary");
    if (!box) return;
    var robots = {};
    SKILLS.forEach(function (sk) { skillRobots(sk).forEach(function (r) { robots[r] = 1; }); });
    var shared = SKILLS.filter(function (sk) { return cov.kinds[sk.id] === "shared"; });
    var splitTasks = [], splitSkills = 0, singleTasks = 0, singleSkills = 0;
    Object.keys(cov.byTask).forEach(function (task) {
      var group = cov.byTask[task];
      var kind = cov.kinds[group[0].id];
      if (kind === "split") { splitTasks.push(group[0].task[lang] || task); splitSkills += group.length; }
      if (kind === "single") { singleTasks++; singleSkills += group.length; }
    });
    var sep = lang === "zh" ? "、" : ", ";
    var sharedRobots = {};
    shared.forEach(function (sk) { skillRobots(sk).forEach(function (r) { sharedRobots[r] = 1; }); });

    box.innerHTML =
      '<p class="sum-total">' + fill(tr("sum.total"), {
        s: SKILLS.length, t: Object.keys(cov.byTask).length, r: Object.keys(robots).length
      }) + '</p>' +
      '<ul class="sum-list">' +
        '<li class="kind-shared"><span class="sum-head">' + fill(tr("sum.shared"), { n: shared.length }) + '</span>' +
          '<span class="sum-sub">' + fill(tr("sum.shared.sub"), {
            names: shared.map(function (sk) { return sk.task[lang] || sk.task.en; }).join(sep),
            robots: Object.keys(sharedRobots).join(" / ")
          }) + '</span></li>' +
        '<li class="kind-split"><span class="sum-head">' + fill(tr("sum.split"), { n: splitTasks.length }) + '</span>' +
          '<span class="sum-sub">' + fill(tr("sum.split.sub"), { names: splitTasks.join(sep), k: splitSkills }) + '</span></li>' +
        '<li class="kind-single"><span class="sum-head">' + fill(tr("sum.single"), { n: singleTasks }) + '</span>' +
          '<span class="sum-sub">' + fill(tr("sum.single.sub"), { k: singleSkills }) + '</span></li>' +
      '</ul>';
  }

  /* numbers shown around the page are counted from data.js, never typed by hand */
  function robotSet(list) {
    var set = {};
    list.forEach(function (sk) { skillRobots(sk).forEach(function (r) { set[r] = 1; }); });
    return Object.keys(set);
  }

  function counts() {
    var tasks = {};
    SKILLS.forEach(function (sk) { tasks[sk.task.en] = 1; });
    var films = {}, filmTasks = {};
    GALLERY.forEach(function (e) {
      films[e.film.id] = 1;
      filmTasks[e.film.task.en] = 1;
    });
    return {
      skills: SKILLS.length,
      tasks: Object.keys(tasks).length,
      robots: robotSet(SKILLS).length,
      films: Object.keys(films).length,
      filmTasks: Object.keys(filmTasks).length
    };
  }

  function renderCounts() {
    var c = counts();
    var pairs = [["stat-skills-hero", String(c.skills).padStart(3, "0")]];
    pairs.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.textContent = pair[1];
    });
  }

  function renderSkills() {
    if (!table) return;
    var head = table.querySelector(".skill-head");
    var cov = skillCoverage();
    var html = SKILLS.map(function (s, i) {
      var name = s.task[lang] || s.task.en;
      var kind = cov.kinds[s.id];
      var note = "";
      if (kind === "shared") {
        note = fill(tr("note.shared"), { n: skillRobots(s).length });
      } else if (kind === "split") {
        note = fill(tr("note.split"), {
          ids: cov.byTask[s.task.en].filter(function (o) { return o.id !== s.id; })
            .map(function (o) { return o.id; }).join(", ")
        });
      }
      return (
        '<a class="skill-row kind-' + kind + '" role="listitem" href="' + REPO + '/tree/main/skills/' + s.id + '"' +
        ' target="_blank" rel="noopener" data-skill="' + s.id + '" data-video="' + s.video + '">' +
          '<span class="idx">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<span class="task"><span class="task-name">' + name + '</span>' +
            (note ? '<span class="task-note">' + note + '</span>' : '') + '</span>' +
          '<span class="sid">' + s.id + '</span>' +
          '<span class="robot">' + robotChips(s) + '</span>' +
          '<span class="model">' + s.model + '</span>' +
          '<span class="arrow" aria-hidden="true">↗</span>' +
        '</a>'
      );
    }).join("");

    table.querySelectorAll("a.skill-row").forEach(function (row) { row.remove(); });
    if (head) head.insertAdjacentHTML("afterend", html);
    else table.innerHTML = html;
    renderSkillSummary(cov);
  }

  function ensureFloat() {
    if (floatBox) return;
    floatBox = document.createElement("div");
    floatBox.className = "skill-float";
    floatBox.setAttribute("aria-hidden", "true");
    floatVideo = document.createElement("video");
    floatVideo.muted = true;
    floatVideo.loop = true;
    floatVideo.playsInline = true;
    floatVideo.preload = "none";
    floatLabel = document.createElement("span");
    floatBox.appendChild(floatVideo);
    floatBox.appendChild(floatLabel);
    document.body.appendChild(floatBox);
  }

  var canPreview = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion;

  if (table && canPreview) {
    table.addEventListener("pointerover", function (e) {
      var row = e.target.closest("a.skill-row");
      if (!row) return;
      ensureFloat();
      floatLabel.textContent = row.getAttribute("data-skill");
      var src = row.getAttribute("data-video");
      if (floatVideo.getAttribute("src") !== src) {
        floatVideo.src = src;
        var attempt = floatVideo.play();
        if (attempt && attempt.catch) attempt.catch(function () {});
      }
      floatBox.classList.add("is-on");
    });

    table.addEventListener("pointermove", function (e) {
      if (!floatBox || !floatBox.classList.contains("is-on")) return;
      var vw = window.innerWidth;
      var x = e.clientX + 28;
      var y = e.clientY - floatBox.offsetHeight * 0.5;
      if (x + floatBox.offsetWidth > vw - 16) x = e.clientX - floatBox.offsetWidth - 28;
      y = Math.max(16, Math.min(window.innerHeight - floatBox.offsetHeight - 16, y));
      floatBox.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    });

    table.addEventListener("pointerleave", function () {
      if (floatBox) floatBox.classList.remove("is-on");
    });
  }

  /* ── 6. chrome ────────────────────────────────────────── */

  var nav = document.getElementById("nav");
  var heroEl = document.getElementById("hero");
  function onChromeScroll() {
    if (!nav) return;
    var y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 24);
    nav.classList.toggle("is-light", heroEl ? y > heroEl.offsetHeight - 64 : false);
  }
  window.addEventListener("scroll", onChromeScroll, { passive: true });
  onChromeScroll();

  var toggle = document.getElementById("lang-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      applyLang(lang === "zh" ? "en" : "zh", true);
    });
  }

  var launchVideo = document.getElementById("launch-video");
  if (launchVideo) {
    var launchStage = launchVideo.closest(".film-stage");
    function markLaunchMissing() {
      launchVideo.classList.add("is-missing");
      if (launchStage) launchStage.classList.add("has-error");
    }
    launchVideo.addEventListener("error", markLaunchMissing);
    launchVideo.addEventListener("loadedmetadata", function () {
      launchVideo.classList.remove("is-missing");
      if (launchStage) launchStage.classList.remove("has-error");
    });
    /* the error can fire before this script runs; re-check a few times */
    if (launchVideo.error) markLaunchMissing();
    [400, 1500].forEach(function (delay) {
      setTimeout(function () {
        if (launchVideo.error || launchVideo.networkState === 3) markLaunchMissing();
      }, delay);
    });
  }

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ── boot ─────────────────────────────────────────────── */

  applyLang(lang, false);
  renderFilms();
  renderSkills();
  renderCounts();

  requestAnimationFrame(function () {
    document.body.classList.add("is-ready");
  });
})();
