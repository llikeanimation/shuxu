(function () {
  "use strict";

  var BASICS = Array.isArray(window.BASICS) ? window.BASICS : [];
  var QUESTIONS = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
  var view = document.getElementById("view");
  var navEls = document.querySelectorAll("[data-nav]");
  var SITE = "高数一 · 计算基本功";

  /* 2027 山东高数Ⅰ 考纲七章，按这个顺序排错题 */
  var CHAPTERS = [
    "函数、极限与连续",
    "一元函数微分学",
    "一元函数积分学",
    "多元函数微积分",
    "向量代数与空间解析几何",
    "无穷级数",
    "常微分方程",
  ];

  function chapterIndex(q) {
    var i = CHAPTERS.indexOf(q.chapter);
    return i < 0 ? CHAPTERS.length : i;
  }

  function sortedQuestions() {
    return QUESTIONS.map(function (q, i) { return { q: q, i: i }; })
      .sort(function (a, b) {
        return chapterIndex(a.q) - chapterIndex(b.q) || a.i - b.i;
      })
      .map(function (x) { return x.q; });
  }

  /* ---------- 小工具 ---------- */

  function el(tag, cls, content) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (content == null) return node;
    if (Array.isArray(content)) {
      content.forEach(function (c) {
        if (c == null) return;
        node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
    } else if (typeof content === "string" || typeof content === "number") {
      node.textContent = String(content);
    } else {
      node.appendChild(content);
    }
    return node;
  }

  function link(href, cls, content) {
    var a = el("a", cls, content);
    a.href = href;
    return a;
  }

  function textOf(b) {
    return [b.title, b.oneLiner, (b.tags || []).join(" "), b.why || ""]
      .join(" ")
      .toLowerCase();
  }

  function matches(item, query) {
    if (!query) return true;
    var hay = item.why !== undefined ? textOf(item) : [
      item.title, item.prompt || "",
    ].join(" ").toLowerCase();
    return query.split(/\s+/).every(function (word) { return hay.indexOf(word) >= 0; });
  }

  function renderMath(root) {
    if (typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(root, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
      ],
      throwOnError: false,
    });
  }

  function setActive(page) {
    navEls.forEach(function (a) {
      if (a.getAttribute("data-nav") === page) a.classList.add("is-active");
      else a.classList.remove("is-active");
    });
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function mount(nodes, page, title) {
    clear(view);
    nodes.forEach(function (n) { if (n) view.appendChild(n); });
    renderMath(view);
    setActive(page);
    document.title = title ? title + " · " + SITE : SITE;
    window.scrollTo(0, 0);
  }

  function searchBox(placeholder, onInput) {
    var input = el("input", "search");
    input.type = "search";
    input.placeholder = placeholder;
    input.setAttribute("aria-label", placeholder);
    input.addEventListener("input", function () { onInput(input.value.trim().toLowerCase()); });
    return input;
  }

  function chips(tags, cls) {
    var wrap = el("div", cls || "chips");
    (tags || []).forEach(function (t) { wrap.appendChild(el("span", "chip", t)); });
    return wrap;
  }

  /* ---------- 基础 ---------- */

  function basicCard(b) {
    var card = link("#/basics/" + b.id, "card basic-card");
    card.appendChild(el("div", "card-kicker", (b.tags || []).join(" · ")));
    card.appendChild(el("h3", "card-title", b.title));
    card.appendChild(el("p", "card-line", b.oneLiner));
    return card;
  }

  function basicsSection(query, limit) {
    var wrap = el("section", "section");
    var list = el("div", "list");
    var showAll = el("a", "more", "查看全部基础 →");
    showAll.href = "#/basics";

    function draw(q) {
      clear(list);
      var items = BASICS.filter(function (b) { return matches(b, q); });
      if (limit) items = items.slice(0, limit);
      if (!items.length) {
        list.appendChild(el("div", "empty", "没有匹配的基础条目，换个关键词试试。"));
      }
      items.forEach(function (b) { list.appendChild(basicCard(b)); });
    }

    var input = searchBox("搜：通分、根号、洛必达、配方…", draw);
    wrap.appendChild(input);
    wrap.appendChild(list);
    if (limit && BASICS.length > limit) wrap.appendChild(showAll);
    draw(query || "");
    return wrap;
  }

  function basicsListPage() {
    var head = el("div", "page-head", [
      el("h1", "page-title", "基础"),
      el("p", "page-sub", "算不动的地方，都在这里：拆式子、通分、有理化、凑微分。"),
      el("div", "stats", [
        el("span", "stat", "基础 " + BASICS.length + " 条"),
        el("span", "stat", "错题 " + QUESTIONS.length + " 道"),
      ]),
    ]);
    mount([head, basicsSection("")], "basics", "基础");
  }

  function stepsList(steps) {
    var ol = el("ol", "steps");
    steps.forEach(function (s) { ol.appendChild(el("li", "", s)); });
    return ol;
  }

  function basicDetailPage(id) {
    var b = BASICS.filter(function (x) { return x.id === id; })[0];
    if (!b) {
      mount([el("div", "empty", "没有这条基础，返回列表看看。"),
             link("#/basics", "back", "← 回到基础")], "basics", "未找到");
      return;
    }

    var related = QUESTIONS.filter(function (q) {
      return (q.basics || []).indexOf(b.id) >= 0;
    });

    var nodes = [
      link("#/basics", "back", "← 基础"),
      el("h1", "page-title", b.title),
      el("p", "lead", b.oneLiner),
      chips(b.tags),
      el("h2", "sec-title", "为什么算不动"),
      el("p", "body-text", b.why),
      el("h2", "sec-title", "该动手做什么"),
      stepsList(b.moves || []),
    ];

    if (b.example) {
      nodes.push(el("h2", "sec-title", "例题"));
      nodes.push(el("p", "body-text", b.example.prompt));
      nodes.push(stepsList(b.example.steps || []));
    }

    if ((b.traps || []).length) {
      nodes.push(el("h2", "sec-title", "容易踩的坑"));
      var ul = el("ul", "traps");
      b.traps.forEach(function (t) { ul.appendChild(el("li", "", t)); });
      nodes.push(ul);
    }

    if (related.length) {
      nodes.push(el("h2", "sec-title", "用到它的错题"));
      var rl = el("div", "list");
      related.forEach(function (q) {
        var a = link("#/questions/" + q.id, "card q-card", [
          el("h3", "card-title", q.prompt || "错题"),
        ]);
        rl.appendChild(a);
      });
      nodes.push(rl);
    }

    nodes.push(el("p", "note-inline", "还是卡？把这一步原样发我，我把“怎么算出来的”补进这条基础。"));
    mount(nodes, "basics", b.title);
  }

  /* ---------- 题目 ---------- */

  function questionCard(q) {
    var card = link("#/questions/" + q.id, "card q-card");
    card.appendChild(el("h3", "card-title", q.prompt || ""));
    return card;
  }

  function questionGroups() {
    var groups = [];
    sortedQuestions().forEach(function (q) {
      var name = q.chapter || "未分类";
      var last = groups[groups.length - 1];
      if (!last || last.name !== name) {
        last = { name: name, items: [] };
        groups.push(last);
      }
      last.items.push(q);
    });
    return groups;
  }

  function questionsPage() {
    var head = el("div", "page-head", [
      el("h1", "page-title", "错题"),
    ]);
    var nodes = [head];

    if (!QUESTIONS.length) {
      nodes.push(el("div", "card empty-card", [
        el("h3", "card-title", "还没有错题"),
        el("p", "card-line", "把题发我，我按这个结构收进来："),
        el("ol", "steps", [
          el("li", "", "题干（拍照或打字都行）"),
          el("li", "", "我画出一步步的正确算法"),
          el("li", "", "标出这题用到的知识点，链到「基础」"),
        ]),
        el("p", "note-inline", "上课前把当天的错题发我，当天就能在手机上看到。"),
      ]));
    } else {
      var groups = questionGroups();
      var current = groups[0].name;

      var tabs = el("div", "cat-tabs");
      var list = el("div", "list");

      function draw() {
        list.textContent = "";
        groups.forEach(function (g) {
          if (g.name === current) {
            g.items.forEach(function (q) { list.appendChild(questionCard(q)); });
          }
        });
        renderMath(list);
        Array.prototype.forEach.call(tabs.children, function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-cat") === current);
        });
      }

      groups.forEach(function (g) {
        var b = el("button", "cat-tab");
        b.type = "button";
        b.setAttribute("data-cat", g.name);
        b.appendChild(el("span", "cat-name", g.name));
        b.appendChild(el("span", "cat-count", String(g.items.length)));
        b.addEventListener("click", function () {
          current = g.name;
          draw();
        });
        tabs.appendChild(b);
      });

      nodes.push(tabs, list);
      draw();
    }

    mount(nodes, "questions", "错题");
  }

  function questionDetailPage(id) {
    var q = QUESTIONS.filter(function (x) { return x.id === id; })[0];
    if (!q) {
      mount([el("div", "empty", "没有这道错题，返回列表看看。"),
             link("#/questions", "back", "← 回到错题")], "questions", "未找到");
      return;
    }
    var nodes = [
      link("#/questions", "back", "← 错题"),
    ];
    nodes.push(el("h1", "page-title q-title", q.prompt || ""));
    nodes.push(el("h2", "sec-title", "正确怎么算"));
    nodes.push(stepsList(q.steps || []));

    if (q.answer) {
      nodes.push(el("h2", "sec-title", "结果"));
      nodes.push(el("p", "answer", q.answer));
    }

    var basics = (q.basics || []).map(function (bid) {
      return BASICS.filter(function (b) { return b.id === bid; })[0];
    }).filter(Boolean);
    if (basics.length) {
      nodes.push(el("h2", "sec-title", "相关基础"));
      var wrap = el("div", "list");
      basics.forEach(function (b) { wrap.appendChild(basicCard(b)); });
      nodes.push(wrap);
    }

    mount(nodes, "questions", "错题");
  }

  /* ---------- 首页 ---------- */

  /* ---------- 路由 ---------- */

  function route() {
    var raw = (location.hash || "").replace(/^#\/?/, "");
    var parts = raw.split("/").filter(Boolean);
    var page = parts[0] || "basics";
    var id = parts[1] || "";

    if (page === "basics") {
      if (id) basicDetailPage(decodeURIComponent(id));
      else basicsListPage();
    } else if (page === "questions") {
      if (id) questionDetailPage(decodeURIComponent(id));
      else questionsPage();
    } else {
      basicsListPage();
    }
  }

  window.addEventListener("hashchange", route);
  route();
})();
