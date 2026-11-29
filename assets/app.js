(function () {
  "use strict";

  var BASICS = Array.isArray(window.BASICS) ? window.BASICS : [];
  var QUESTIONS = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
  var view = document.getElementById("view");
  var navEls = document.querySelectorAll("[data-nav]");
  var SITE = "高数一 · 计算基本功";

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
    } else if (typeof content === "string") {
      node.textContent = content;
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
      item.title, item.source || "", item.stuck || "", item.prompt || "",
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
      nodes.push(el("h2", "sec-title", "用到它的题"));
      var rl = el("div", "list");
      related.forEach(function (q) {
        var a = link("#/questions/" + q.id, "card", [
          el("div", "card-kicker", q.source || "题目"),
          el("h3", "card-title", q.title),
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
    var card = link("#/questions/" + q.id, "card");
    card.appendChild(el("div", "card-kicker", q.source || "题目"));
    card.appendChild(el("h3", "card-title", q.title));
    if (q.stuck) card.appendChild(el("p", "card-line", "卡在：" + q.stuck));
    return card;
  }

  function questionsPage() {
    var head = el("div", "page-head", [
      el("h1", "page-title", "题目"),
      el("p", "page-sub", "你发来的题，记在这里；卡住的那一步，链到对应的基础。"),
    ]);
    var nodes = [head];

    if (!QUESTIONS.length) {
      nodes.push(el("div", "card empty-card", [
        el("h3", "card-title", "还没有题目"),
        el("p", "card-line", "把题发我，我按这个结构收进来："),
        el("ol", "steps", [
          el("li", "", "题干（拍照或打字都行）"),
          el("li", "", "你卡住的那一步，原话就行"),
          el("li", "", "这一步怎么算出来的，逐行写清"),
          el("li", "", "它属于哪条基础（比如通分、根号、配方法）"),
        ]),
        el("p", "note-inline", "上课前把当天的题发我，当天就能在手机上看到。"),
      ]));
    } else {
      var list = el("div", "list");
      QUESTIONS.forEach(function (q) { list.appendChild(questionCard(q)); });
      nodes.push(list);
    }

    mount(nodes, "questions", "题目");
  }

  function questionDetailPage(id) {
    var q = QUESTIONS.filter(function (x) { return x.id === id; })[0];
    if (!q) {
      mount([el("div", "empty", "没有这道题，返回列表看看。"),
             link("#/questions", "back", "← 回到题目")], "questions", "未找到");
      return;
    }
    var nodes = [
      link("#/questions", "back", "← 题目"),
      el("div", "card-kicker", q.source || ""),
      el("h1", "page-title", q.title),
      el("p", "body-text", q.prompt || ""),
    ];
    if (q.stuck) {
      nodes.push(el("h2", "sec-title", "我卡在哪"));
      nodes.push(el("p", "stuck", q.stuck));
    }
    nodes.push(el("h2", "sec-title", "这一步怎么来的"));
    nodes.push(stepsList(q.steps || []));

    var basics = (q.basics || []).map(function (bid) {
      return BASICS.filter(function (b) { return b.id === bid; })[0];
    }).filter(Boolean);
    if (basics.length) {
      nodes.push(el("h2", "sec-title", "相关基础"));
      var wrap = el("div", "list");
      basics.forEach(function (b) { wrap.appendChild(basicCard(b)); });
      nodes.push(wrap);
    }

    mount(nodes, "questions", q.title);
  }

  /* ---------- 首页 ---------- */

  function homePage() {
    var nodes = [
      el("section", "hero", [
        el("h1", "hero-title", "不会算，不是不会公式"),
        el("p", "hero-sub", "真正卡住人的，是通分、拆项、有理化、凑微分这些手上功夫。这里按“算不动的地方”整理，不按教材章节。"),
        el("div", "stats", [
          el("span", "stat", "基础 " + BASICS.length + " 条"),
          el("span", "stat", "题目 " + QUESTIONS.length + " 道"),
        ]),
      ]),
      el("div", "section-head", [
        el("h2", "sec-title", "基础是中心"),
        link("#/basics", "more", "全部 →"),
      ]),
      basicsSection("", 6),
    ];
    mount(nodes, "home", "");
  }

  /* ---------- 路由 ---------- */

  function route() {
    var raw = (location.hash || "").replace(/^#\/?/, "");
    var parts = raw.split("/").filter(Boolean);
    var page = parts[0] || "home";
    var id = parts[1] || "";

    if (page === "basics") {
      if (id) basicDetailPage(decodeURIComponent(id));
      else basicsListPage();
    } else if (page === "questions") {
      if (id) questionDetailPage(decodeURIComponent(id));
      else questionsPage();
    } else {
      homePage();
    }
  }

  window.addEventListener("hashchange", route);
  route();
})();
