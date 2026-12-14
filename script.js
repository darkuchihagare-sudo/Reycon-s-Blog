/* Reycon blog - script.js
   Builds the page from config.js and posts.js. You should not need to edit this. */

(function () {
  "use strict";

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
                "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  var site = window.SITE || {};
  var giscus = window.GISCUS || {};
  var siteTitle = site.title || "Reycon";

  /* ---------- text helpers ---------- */

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Inline formatting: [text](https://url), **bold**, *italic*
  function inline(s) {
    s = esc(s);
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*(.+?)\*/g, "<em>$1</em>");
    return s;
  }

  function paragraphs(text) {
    var t = String(text || "").replace(/\r\n/g, "\n").trim();
    return t ? t.split(/\n\s*\n/) : [];
  }

  function renderBlocks(blocks) {
    return blocks.map(function (b) {
      b = b.trim();
      if (/^>/.test(b)) {
        var q = b.split("\n").map(function (line) {
          return line.replace(/^>\s?/, "");
        }).join("\n");
        return "<blockquote>" + inline(q).replace(/\n/g, "<br>") + "</blockquote>";
      }
      if (/^---+$/.test(b)) return "<hr>";
      return "<p>" + inline(b).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  // Long posts are shortened in the list; the full text is on the post's own page.
  function excerpt(blocks) {
    var total = blocks.join("\n\n").length;
    if (total <= 1200) return { blocks: blocks, cut: false };
    var out = [];
    var len = 0;
    for (var i = 0; i < blocks.length; i++) {
      out.push(blocks[i]);
      len += blocks[i].length;
      if (len >= 600) break;
    }
    return { blocks: out, cut: out.length < blocks.length };
  }

  /* ---------- dates ---------- */

  function parseDate(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/.exec(String(str || ""));
    if (!m) return null;
    return { y: +m[1], mo: +m[2], d: +m[3], hh: m[4], mm: m[5] };
  }

  function formatDate(str) {
    var p = parseDate(str);
    if (!p) return esc(str || "");
    var dt = new Date(p.y, p.mo - 1, p.d);
    var s = DAYS[dt.getDay()] + ", " + p.d + " " + MONTHS[p.mo - 1] + " " + p.y;
    if (p.hh) s += " at " + p.hh + ":" + p.mm;
    return s;
  }

  function monthLabel(key) {
    var m = /^(\d{4})-(\d{2})$/.exec(key);
    return m ? MONTHS[+m[2] - 1] + " " + m[1] : key;
  }

  /* ---------- data ---------- */

  var posts = (window.POSTS || []).slice();
  posts.forEach(function (p) {
    if (!p.id) p.id = String(p.date || "").replace(/\D/g, "");
  });
  posts.sort(function (a, b) {
    var x = String(a.date || ""), y = String(b.date || "");
    return x < y ? 1 : x > y ? -1 : 0;
  });

  /* ---------- page furniture ---------- */

  var now = new Date();
  document.getElementById("site-title").textContent = siteTitle;
  document.getElementById("site-tagline").textContent = site.tagline || "";
  document.getElementById("about").innerHTML = renderBlocks(paragraphs(site.about));
  document.getElementById("today").textContent =
    DAYS[now.getDay()] + ", " + now.getDate() + " " + MONTHS[now.getMonth()] + " " + now.getFullYear();
  document.getElementById("year").textContent = now.getFullYear();

  var counts = {};
  posts.forEach(function (p) {
    var key = String(p.date || "").slice(0, 7);
    counts[key] = (counts[key] || 0) + 1;
  });
  var archive = Object.keys(counts).sort().reverse().map(function (key) {
    return '<li><a href="?m=' + encodeURIComponent(key) + '">' + esc(monthLabel(key)) +
           "</a> (" + counts[key] + ")</li>";
  }).join("");
  document.getElementById("archive").innerHTML = archive || "<li>No posts yet</li>";

  /* ---------- posts ---------- */

  function postHTML(p, full) {
    var blocks = paragraphs(p.text);
    var shown = full ? { blocks: blocks, cut: false } : excerpt(blocks);
    var link = "?p=" + encodeURIComponent(p.id);

    var title = "";
    if (p.title) {
      title = '<h2 class="post-title">' +
        (full ? esc(p.title) : '<a href="' + link + '">' + esc(p.title) + "</a>") +
        "</h2>";
    }

    return '<div class="post" id="post-' + esc(p.id) + '">' +
      '<div class="avatar">' + esc((site.author || "R").charAt(0)) + "</div>" +
      '<div class="post-main">' +
        '<div class="post-meta"><span class="author">' + esc(site.author || "Reycon") + "</span> &middot; " +
          '<a href="' + link + '">' + formatDate(p.date) + "</a></div>" +
        title +
        '<div class="post-text">' + renderBlocks(shown.blocks) +
          (shown.cut ? '<p><a href="' + link + '">Read the rest &raquo;</a></p>' : "") +
        "</div>" +
        '<div class="post-actions"><button type="button" class="linklike" data-id="' + esc(p.id) + '">Responses</button></div>' +
        '<div class="thread" hidden></div>' +
      "</div></div>";
  }

  var params = new URLSearchParams(window.location.search);
  var wantedPost = params.get("p");
  var wantedMonth = params.get("m");

  var list = posts;
  var full = false;
  var html = "";

  if (wantedPost) {
    list = posts.filter(function (p) { return p.id === wantedPost; });
    full = true;
    html += '<p class="back"><a href="./">&laquo; All posts</a></p>';
    if (list.length && list[0].title) document.title = list[0].title + " \u2013 " + siteTitle;
  } else if (wantedMonth) {
    list = posts.filter(function (p) { return String(p.date || "").slice(0, 7) === wantedMonth; });
    html += '<h2 class="view-title">' + esc(monthLabel(wantedMonth)) +
            ' <a class="back" href="./">&laquo; All posts</a></h2>';
  }

  if (!list.length) html += "<p>Nothing here yet.</p>";
  list.forEach(function (p) { html += postHTML(p, full); });

  var content = document.getElementById("content");
  content.innerHTML = html;

  /* ---------- responses (giscus) ----------
     Only one thread is open at a time; giscus does not cope with several
     on the same page. */

  var openBox = null;
  var openBtn = null;

  function closeThread() {
    if (!openBox) return;
    openBox.innerHTML = "";
    openBox.hidden = true;
    openBtn.textContent = "Responses";
    openBox = null;
    openBtn = null;
  }

  function giscusReady() {
    return giscus.repo && giscus.repoId && giscus.categoryId && !/YOUR-/.test(giscus.repo);
  }

  function toggleThread(btn) {
    var box = btn.parentNode.nextElementSibling;
    var wasOpen = (box === openBox);
    closeThread();
    if (wasOpen) return;

    box.hidden = false;
    btn.textContent = "Hide responses";
    openBox = box;
    openBtn = btn;

    if (!giscusReady()) {
      box.innerHTML = '<p class="notice">Responses are not switched on yet. ' +
                      "(Owner: see the README and fill in GISCUS in config.js.)</p>";
      return;
    }

    box.innerHTML = '<p class="notice">To respond you need a free GitHub account.</p>';

    var s = document.createElement("script");
    s.src = "https://giscus.app/client.js";
    s.async = true;
    s.crossOrigin = "anonymous";
    s.setAttribute("data-repo", giscus.repo);
    s.setAttribute("data-repo-id", giscus.repoId);
    s.setAttribute("data-category", giscus.category || "Responses");
    s.setAttribute("data-category-id", giscus.categoryId);
    s.setAttribute("data-mapping", "specific");
    s.setAttribute("data-term", btn.getAttribute("data-id"));
    s.setAttribute("data-strict", "0");
    s.setAttribute("data-reactions-enabled", "0");
    s.setAttribute("data-emit-metadata", "0");
    s.setAttribute("data-input-position", "top");
    s.setAttribute("data-theme", "light");
    s.setAttribute("data-lang", "en");
    box.appendChild(s);
  }

  content.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("button[data-id]") : null;
    if (btn) toggleThread(btn);
  });
})();
