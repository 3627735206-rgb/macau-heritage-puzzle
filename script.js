(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function readStorage(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // The interactions remain usable when storage is unavailable.
    }
  }

  var toastTimer;
  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2700);
  }

  /* Header and mobile menu -------------------------------------------- */
  var header = document.getElementById("site-header");
  var menuButton = document.getElementById("menu-button");
  var mainNav = document.getElementById("main-nav");

  function setMenu(open) {
    if (!menuButton || !mainNav) return;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.querySelector(".sr-only").textContent = open ? "關閉選單" : "開啟選單";
    mainNav.classList.toggle("open", open);
  }

  if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    mainNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", function (event) {
      if (
        menuButton.getAttribute("aria-expanded") === "true" &&
        !menuButton.contains(event.target) &&
        !mainNav.contains(event.target)
      ) {
        setMenu(false);
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  function updateHeader() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 16);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* Reveal on scroll --------------------------------------------------- */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -35px" }
    );
    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* Cultural collection ------------------------------------------------ */
  var heritageCards = [
    {
      id: "drunken-dragon",
      number: "CARD 01",
      glyph: "龍",
      title: "舞醉龍",
      categories: ["festival", "performance"],
      tags: ["節慶與社區", "表演"],
      stamp: "四月初八前後",
      color: "#df5a3f",
      deep: "#a93c2e",
      summary: "舞者帶着醉意舞動木龍，把漁行記憶、社區情誼與平安祝願跳成一場街頭舞蹈。",
      lead: "一場看似醉步蹣跚的舞龍，其實每一步都有拍子與默契。",
      story: [
        "舞醉龍相傳與昔日鮮魚行行業的習俗有關。舞者一邊飲酒，一邊舞動木製龍身，以搖擺、翻騰的動作營造醉態，祈求風調雨順、社區平安。",
        "今天見到的舞醉龍，既保留傳統儀式感，也成為街坊相聚的文化時刻。它提醒我們：節慶不只是假期，更是社區共同記憶的年度重演。"
      ],
      observation: "留意舞步如何配合鑼鼓，以及街坊、商戶和表演隊伍之間形成的空間關係。"
    },
    {
      id: "cantonese-opera",
      number: "CARD 02",
      glyph: "戲",
      title: "粵劇",
      categories: ["performance"],
      tags: ["表演", "音樂與語言"],
      stamp: "唱 · 做 · 念 · 打",
      color: "#1b4d89",
      deep: "#123c6f",
      summary: "一段唱腔、一身戲服、一個亮相，把廣東話的聲調變成舞台上的情感與節奏。",
      lead: "粵劇不是只有「看故事」，也是聽語言、看身段和讀舞美的綜合體驗。",
      story: [
        "粵劇是源自廣東地區的地方戲曲，以粵語演唱，結合唱、做、念、打等表演方式。角色行當、鑼鼓音樂和華麗戲服共同建立舞台世界。",
        "在澳門，粵劇透過戲棚演出、社團活動和校園推廣延續。欣賞時可以從一個簡單問題開始：同一句歌詞，為甚麼換一種聲調和停頓，就會有完全不同的情緒？"
      ],
      observation: "選一小段唱腔，留意語言聲調、鑼鼓點和演員手勢如何互相配合。"
    },
    {
      id: "herbal-tea",
      number: "CARD 03",
      glyph: "茶",
      title: "涼茶配製",
      categories: ["craft"],
      tags: ["味道與手藝", "生活智慧"],
      stamp: "草本 · 氣味",
      color: "#b8742a",
      deep: "#80501c",
      summary: "從藥材櫃的氣味到一碗深色茶湯，涼茶把嶺南生活裡的草本知識帶進城市日常。",
      lead: "涼茶的入口是味道，背後則是辨認材料、配搭與傳承經驗的知識。",
      story: [
        "涼茶文化流行於嶺南一帶，常見材料包括多種草本植物。不同店舖和家庭會有自己的配方與熬煮方式，形成多樣的氣味和口感。",
        "本網站只把它視為文化知識的入口，不提供保健或醫療建議。真正值得觀察的是：材料名稱、店舖空間、語言稱呼和日常習慣，怎樣一起構成一座城市的味道記憶。"
      ],
      observation: "經過涼茶店時，留意招牌用語、容器、氣味，以及長輩如何向年輕一代解釋材料。"
    },
    {
      id: "patua-theatre",
      number: "CARD 04",
      glyph: "語",
      title: "土生土語話劇",
      categories: ["performance"],
      tags: ["語言", "劇場與幽默"],
      stamp: "Patuá · 舞台",
      color: "#6c3e86",
      deep: "#4b2862",
      summary: "土生葡人把多元語言和文化經驗帶上舞台，以幽默對白保存一個社群的聲線。",
      lead: "當一種語言主要在家庭和社群中使用，劇場便成為讓它繼續被聽見的重要空間。",
      story: [
        "土生土語常被稱為 Patuá，是澳門土生葡人社群在長期文化接觸中形成的語言。土生土語話劇以這種語言創作和演出，內容常結合日常生活、文化身份與幽默。",
        "即使觀眾不完全聽懂每個詞，仍可從語氣、動作、音樂和舞台關係感受故事的節奏。語言不只是溝通工具，也是社群記憶的容器。"
      ],
      observation: "先不急着逐字翻譯，留意說話節奏、語調變化和觀眾的笑聲出現在哪裡。"
    },
    {
      id: "incense-making",
      number: "CARD 05",
      glyph: "香",
      title: "神香製作技藝",
      categories: ["craft"],
      tags: ["雙手與手藝", "社區產業"],
      stamp: "搓 · 晾 · 香",
      color: "#2d7a73",
      deep: "#1c5954",
      summary: "香粉、竹枝與一雙熟練的手，把日常材料變成廟宇和家庭裡熟悉的一縷氣味。",
      lead: "一支香的完成，需要材料比例、手勢力度、天氣和時間一起合作。",
      story: [
        "傳統神香製作包括處理竹枝、搓上香粉、晾曬等工序。不同香品在材料、粗細、燃燒時間和氣味上各有講究，技術往往透過師徒或家庭方式傳承。",
        "在現代城市中，手藝面對機器生產和空間變化的挑戰。把神香工藝放回社區觀看，會發現它連繫着信仰生活、家庭記憶與本地小工業。"
      ],
      observation: "想一想：同一種材料，為甚麼會因天氣、手勢和等待時間不同，而變成不一樣的成品？"
    },
    {
      id: "nezha-belief",
      number: "CARD 06",
      glyph: "蓮",
      title: "哪吒信俗",
      categories: ["festival"],
      tags: ["節慶與信俗", "社區記憶"],
      stamp: "守護 · 街坊",
      color: "#c04a68",
      deep: "#8d304a",
      summary: "廟宇、誕會、巡遊與街坊合作，把一個守護故事變成社區每年重聚的理由。",
      lead: "信俗不只關於祈求，也關乎一群人如何一起籌備、參與和傳遞記憶。",
      story: [
        "哪吒信俗在澳門社區中延續，與廟宇文化、誕會活動和街坊組織緊密相連。節慶期間，居民透過儀式、巡遊和聚餐參與其中。",
        "從文化研究角度，可以同時觀察三個層面：故事如何被講述、廟宇空間如何使用，以及不同年齡的街坊如何分工。這些細節讓傳統不再只是課本名詞。"
      ],
      observation: "留意節慶中誰在準備、誰在觀看、誰在講解；一個傳統往往由很多種參與方式共同完成。"
    }
  ];

  var favoriteIds = new Set(Array.isArray(readStorage("mhp-favorites-v1", [])) ? readStorage("mhp-favorites-v1", []) : []);
  var currentFilter = "all";
  var favoritesOnly = false;
  var activeModalId = null;
  var lastFocusedElement = null;
  var cardGrid = document.getElementById("card-grid");
  var favoriteCount = document.getElementById("favorite-count");
  var favoriteFilter = document.getElementById("favorite-filter");
  var filters = document.getElementById("collection-filters");
  var modal = document.getElementById("card-modal");
  var modalClose = document.getElementById("modal-close");
  var modalFavorite = document.getElementById("modal-favorite");

  function cardById(id) {
    return heritageCards.find(function (card) {
      return card.id === id;
    });
  }

  function saveFavorites() {
    writeStorage("mhp-favorites-v1", Array.from(favoriteIds));
  }

  function updateFavoriteUI() {
    if (favoriteCount) favoriteCount.textContent = String(favoriteIds.size);
    if (favoriteFilter) favoriteFilter.setAttribute("aria-pressed", String(favoritesOnly));
    document.querySelectorAll("[data-favorite-id]").forEach(function (button) {
      var selected = favoriteIds.has(button.dataset.favoriteId);
      button.classList.toggle("is-favorite", selected);
      button.setAttribute("aria-pressed", String(selected));
      button.setAttribute("aria-label", (selected ? "取消收藏" : "收藏") + (cardById(button.dataset.favoriteId) || {}).title);
      button.textContent = selected ? "♥" : "♡";
    });

    if (activeModalId && modalFavorite) {
      var selected = favoriteIds.has(activeModalId);
      modalFavorite.classList.toggle("is-favorite", selected);
      modalFavorite.setAttribute("aria-pressed", String(selected));
      modalFavorite.querySelector("b").textContent = selected ? "已收藏故事卡" : "加入收藏";
    }
  }

  function renderCards() {
    if (!cardGrid) return;
    var visible = heritageCards.filter(function (card) {
      var categoryMatch = currentFilter === "all" || card.categories.indexOf(currentFilter) !== -1;
      var favoriteMatch = !favoritesOnly || favoriteIds.has(card.id);
      return categoryMatch && favoriteMatch;
    });

    if (!visible.length) {
      cardGrid.innerHTML =
        '<div class="empty-state"><span>♡</span><h3>收藏櫃暫時空白</h3><p>翻開一張故事卡，再按卡片右下角的愛心，把它放進這裡。</p></div>';
      updateFavoriteUI();
      return;
    }

    cardGrid.innerHTML = visible
      .map(function (card) {
        var selected = favoriteIds.has(card.id);
        return (
          '<article class="culture-card" style="--card-color:' +
          card.color +
          ";--card-deep:" +
          card.deep +
          '">' +
          '<div class="card-visual">' +
          '<span class="card-index">' +
          card.number +
          "</span>" +
          '<span class="card-glyph" aria-hidden="true">' +
          card.glyph +
          "</span>" +
          '<span class="card-stamp">' +
          card.stamp +
          "</span>" +
          "</div>" +
          '<div class="card-body">' +
          '<p class="card-tags">' +
          card.tags.join(" · ") +
          "</p>" +
          "<h3>" +
          card.title +
          "</h3>" +
          "<p>" +
          card.summary +
          "</p>" +
          '<div class="card-foot">' +
          '<button class="card-more" type="button" data-open-card="' +
          card.id +
          '">翻開故事 <span>→</span></button>' +
          '<button class="card-fav' +
          (selected ? " is-favorite" : "") +
          '" type="button" data-favorite-id="' +
          card.id +
          '" aria-pressed="' +
          selected +
          '" aria-label="' +
          (selected ? "取消收藏" : "收藏") +
          card.title +
          '">' +
          (selected ? "♥" : "♡") +
          "</button>" +
          "</div></div></article>"
        );
      })
      .join("");
    updateFavoriteUI();
  }

  if (filters) {
    filters.addEventListener("click", function (event) {
      var button = event.target.closest(".filter-btn");
      if (!button) return;
      currentFilter = button.dataset.filter;
      filters.querySelectorAll(".filter-btn").forEach(function (item) {
        item.classList.toggle("is-active", item === button);
      });
      renderCards();
    });
  }

  if (favoriteFilter) {
    favoriteFilter.addEventListener("click", function () {
      favoritesOnly = !favoritesOnly;
      renderCards();
    });
  }

  function openModal(id) {
    var card = cardById(id);
    if (!card || !modal) return;
    activeModalId = id;
    lastFocusedElement = document.activeElement;
    document.getElementById("modal-art").style.setProperty("--modal-color", card.color);
    document.getElementById("modal-art").style.setProperty("--modal-deep", card.deep);
    document.getElementById("modal-art").innerHTML = "<span>" + card.glyph + '</span><small>' + card.stamp + "</small>";
    document.getElementById("modal-number").textContent = card.number + " / 06";
    document.getElementById("modal-tags").textContent = card.tags.join(" · ");
    document.getElementById("modal-title").textContent = card.title;
    document.getElementById("modal-lead").textContent = card.lead;
    document.getElementById("modal-story").innerHTML = card.story
      .map(function (paragraph) {
        return "<p>" + paragraph + "</p>";
      })
      .join("");
    document.getElementById("modal-observation").textContent = card.observation;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    updateFavoriteUI();
    window.setTimeout(function () {
      if (modalClose) modalClose.focus();
    }, 30);
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    activeModalId = null;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  }

  function toggleFavorite(id) {
    var card = cardById(id);
    if (!card) return;
    if (favoriteIds.has(id)) {
      favoriteIds.delete(id);
      showToast("已從收藏櫃移除《" + card.title + "》");
    } else {
      favoriteIds.add(id);
      showToast("已把《" + card.title + "》放入收藏");
    }
    saveFavorites();
    updateFavoriteUI();
    if (favoritesOnly) renderCards();
  }

  if (cardGrid) {
    cardGrid.addEventListener("click", function (event) {
      var openButton = event.target.closest("[data-open-card]");
      var favButton = event.target.closest("[data-favorite-id]");
      if (openButton) openModal(openButton.dataset.openCard);
      if (favButton) toggleFavorite(favButton.dataset.favoriteId);
    });
  }

  if (modal) {
    modalClose.addEventListener("click", closeModal);
    modal.querySelector("[data-close-modal]").addEventListener("click", closeModal);
    modalFavorite.addEventListener("click", function () {
      if (activeModalId) toggleFavorite(activeModalId);
    });
    document.addEventListener("keydown", function (event) {
      if (modal.hidden) return;
      if (event.key === "Escape") closeModal();
      if (event.key === "Tab") {
        var focusable = Array.prototype.slice.call(
          modal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  renderCards();

  /* Story route generator --------------------------------------------- */
  var routeForm = document.getElementById("route-form");
  var routeTicket = document.getElementById("route-ticket");
  var resetRoute = document.getElementById("reset-route");

  var routeDetails = {
    "drunken-dragon": { label: "走進街坊記憶裡的節慶舞步", interests: ["sound", "belief"], slow: 8, family: 9, deep: 5 },
    "cantonese-opera": { label: "聽一段鑼鼓、唱腔與身段", interests: ["sound"], slow: 6, family: 5, deep: 9 },
    "herbal-tea": { label: "從氣味與材料讀城市日常", interests: ["taste"], slow: 9, family: 7, deep: 8 },
    "patua-theatre": { label: "在笑聲裡尋找多元語言的聲音", interests: ["sound"], slow: 5, family: 4, deep: 7 },
    "incense-making": { label: "看一雙手如何把材料變成香", interests: ["craft", "taste"], slow: 7, family: 6, deep: 10 },
    "nezha-belief": { label: "沿着廟宇與誕會閱讀社區守護", interests: ["belief"], slow: 8, family: 10, deep: 8 }
  };

  var routeTitles = {
    sound: "把舞台與街頭串起來",
    craft: "慢慢看一雙手",
    taste: "翻開城市的氣味",
    belief: "沿着節慶尋找守護",
    "sound+taste": "鼓聲與茶香之間",
    "sound+craft": "舞台背後的雙手",
    "sound+belief": "鼓聲裡的城市守護",
    "craft+taste": "從一炷香到一碗茶",
    "craft+belief": "手藝與守護的午後",
    "taste+belief": "一碗涼茶，一段守護故事"
  };

  var ticketWord = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K"];

  function selectedInterests() {
    return Array.prototype.slice
      .call(routeForm.querySelectorAll('input[name="interest"]:checked'))
      .map(function (input) {
        return input.value;
      });
  }

  function generateRoute() {
    if (!routeForm) return;
    var interests = selectedInterests();
    if (!interests.length) {
      var fallback = routeForm.querySelector('input[name="interest"][value="sound"]');
      if (fallback) fallback.checked = true;
      interests = ["sound"];
      showToast("先替你選了「聲音與表演」，你仍可再調整。");
    }
    var durationNode = routeForm.querySelector('input[name="duration"]:checked');
    var paceNode = routeForm.querySelector('input[name="pace"]:checked');
    var duration = durationNode ? durationNode.value : "half";
    var pace = paceNode ? paceNode.value : "slow";
    var stopCount = duration === "full" ? 4 : 3;
    var todaySeed = new Date().getDate() + new Date().getHours();

    var scored = heritageCards
      .map(function (card, index) {
        var detail = routeDetails[card.id];
        var matches = detail.interests.filter(function (value) {
          return interests.indexOf(value) !== -1;
        }).length;
        var varied = (index * 7 + todaySeed + stopCount) % 5;
        return { id: card.id, score: matches * 30 + detail[pace] + varied };
      })
      .sort(function (a, b) {
        return b.score - a.score;
      });
    var chosen = scored.slice(0, stopCount).map(function (item) {
      return cardById(item.id);
    });

    var titleKey = interests.length > 1 ? interests.slice().sort().join("+") : interests[0];
    var paceLabel = { slow: "慢遊", family: "親子探索", deep: "深度散步" }[pace];
    var title = (routeTitles[titleKey] || "把澳門故事重新排列") + " · " + paceLabel;
    var serial =
      "MAC-" +
      ticketWord[Math.floor(Math.random() * ticketWord.length)] +
      String(100 + Math.floor(Math.random() * 899)) +
      "-" +
      String(stopCount);

    document.getElementById("ticket-id").textContent = serial;
    document.getElementById("ticket-title").textContent = title;
    document.getElementById("ticket-time").textContent = duration === "full" ? "約 4.5 小時探索份量" : "約 2.5 小時探索份量";
    document.getElementById("ticket-mood").textContent = paceLabel + "模式";
    document.getElementById("ticket-stops").innerHTML = chosen
      .map(function (card, index) {
        return (
          '<div class="ticket-stop"><b>0' +
          (index + 1) +
          "</b><span>" +
          card.title +
          "<small>" +
          routeDetails[card.id].label +
          " · " +
          card.tags[0] +
          "</small></span></div>"
        );
      })
      .join("");
    routeTicket.classList.remove("is-new");
    void routeTicket.offsetWidth;
    routeTicket.classList.add("is-new");
    writeStorage("mhp-last-route-v1", {
      title: title,
      serial: serial,
      time: duration === "full" ? "約 4.5 小時探索份量" : "約 2.5 小時探索份量",
      mood: paceLabel + "模式",
      stops: chosen.map(function (card) {
        return card.id;
      })
    });
    showToast("文化路線票已印出");
  }

  if (routeForm) {
    routeForm.addEventListener("change", function (event) {
      if (event.target.name !== "interest") return;
      var selected = selectedInterests();
      if (selected.length > 2) {
        event.target.checked = false;
        showToast("路線票最多可選兩項興趣，讓主題更集中。");
      }
    });
    routeForm.addEventListener("submit", function (event) {
      event.preventDefault();
      generateRoute();
    });
  }

  if (resetRoute) {
    resetRoute.addEventListener("click", function () {
      routeForm.reset();
      document.getElementById("ticket-id").textContent = "MAC-001";
      document.getElementById("ticket-title").textContent = "等待蓋印";
      document.getElementById("ticket-time").textContent = "約 2.5 小時";
      document.getElementById("ticket-mood").textContent = "慢遊模式";
      document.getElementById("ticket-stops").innerHTML = '<p>選好左邊的條件，再按「印出我的路線票」。</p>';
      routeTicket.classList.remove("is-new");
      try {
        localStorage.removeItem("mhp-last-route-v1");
      } catch (error) {
        // Ignore storage restrictions.
      }
      showToast("路線印刷所已重設");
    });
  }

  /* Memory matching game ----------------------------------------------- */
  var memoryBoard = document.getElementById("memory-board");
  var pairsFound = document.getElementById("pairs-found");
  var moveCount = document.getElementById("move-count");
  var timerNode = document.getElementById("timer");
  var bestScoreNode = document.getElementById("best-score");
  var gameMessage = document.getElementById("game-message");
  var shuffleButton = document.getElementById("shuffle-game");
  var memoryPairs = [
    { id: "dragon", glyph: "龍", name: "舞醉龍" },
    { id: "opera", glyph: "戲", name: "粵劇" },
    { id: "tea", glyph: "茶", name: "涼茶" },
    { id: "patua", glyph: "語", name: "土生土語話劇" },
    { id: "incense", glyph: "香", name: "神香製作" },
    { id: "nezha", glyph: "蓮", name: "哪吒信俗" }
  ];
  var firstCard = null;
  var secondCard = null;
  var gameLocked = false;
  var gameMoves = 0;
  var gamePairs = 0;
  var gameSeconds = 0;
  var gameStarted = false;
  var gameTimer = null;
  var gameTimeout = null;
  var gameRound = 0;
  var bestScore = readStorage("mhp-memory-best-v1", null);

  function formatTime(seconds) {
    var mins = Math.floor(seconds / 60);
    var secs = seconds % 60;
    return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
  }

  function renderBestScore() {
    if (!bestScoreNode) return;
    if (bestScore && Number.isFinite(Number(bestScore.moves))) {
      bestScoreNode.textContent = String(bestScore.moves) + " 步 · " + formatTime(Number(bestScore.seconds || 0));
    } else {
      bestScoreNode.textContent = "尚未完成";
    }
  }

  function updateGameStats() {
    pairsFound.textContent = String(gamePairs);
    moveCount.textContent = String(gameMoves);
    timerNode.textContent = formatTime(gameSeconds);
  }

  function stopGameTimer() {
    if (gameTimer) {
      window.clearInterval(gameTimer);
      gameTimer = null;
    }
  }

  function startGameTimer() {
    if (gameStarted) return;
    gameStarted = true;
    gameTimer = window.setInterval(function () {
      gameSeconds += 1;
      timerNode.textContent = formatTime(gameSeconds);
    }, 1000);
  }

  function shuffleArray(items) {
    var array = items.slice();
    for (var i = array.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = array[i];
      array[i] = array[j];
      array[j] = temp;
    }
    return array;
  }

  function newMemoryGame() {
    if (!memoryBoard) return;
    gameRound += 1;
    window.clearTimeout(gameTimeout);
    stopGameTimer();
    firstCard = null;
    secondCard = null;
    gameLocked = false;
    gameMoves = 0;
    gamePairs = 0;
    gameSeconds = 0;
    gameStarted = false;
    var cards = [];
    memoryPairs.forEach(function (pair) {
      cards.push({ pairId: pair.id, glyph: pair.glyph, name: pair.name });
      cards.push({ pairId: pair.id, glyph: pair.glyph, name: pair.name });
    });
    cards = shuffleArray(cards);
    memoryBoard.innerHTML = cards
      .map(function (card, index) {
        return (
          '<button class="memory-card" type="button" data-index="' +
          index +
          '" data-pair="' +
          card.pairId +
          '" aria-label="第 ' +
          (index + 1) +
          ' 張牌，未翻開">' +
          '<span class="memory-face memory-back" aria-hidden="true">澳</span>' +
          '<span class="memory-face memory-front" aria-hidden="true">' +
          card.glyph +
          "</span></button>"
        );
      })
      .join("");
    memoryBoard.querySelectorAll(".memory-card").forEach(function (button) {
      button.addEventListener("click", function () {
        flipMemoryCard(button);
      });
    });
    updateGameStats();
    renderBestScore();
    if (gameMessage) {
      gameMessage.textContent = "翻開兩張牌，開始你的文化記憶挑戰。";
      gameMessage.classList.remove("is-success");
    }
  }

  function flipMemoryCard(button) {
    if (gameLocked || button.classList.contains("is-flipped") || button.classList.contains("is-matched")) return;
    startGameTimer();
    button.classList.add("is-flipped");
    button.disabled = true;
    button.setAttribute("aria-label", "已翻開：" + (memoryPairs.find(function (pair) {
      return pair.id === button.dataset.pair;
    }) || {}).name);

    if (!firstCard) {
      firstCard = button;
      gameMessage.textContent = "記住這個圖騰，再選第二張。";
      return;
    }
    secondCard = button;
    gameMoves += 1;
    updateGameStats();
    gameLocked = true;
    var currentRound = gameRound;

    if (firstCard.dataset.pair === secondCard.dataset.pair) {
      var pairName = (memoryPairs.find(function (pair) {
        return pair.id === firstCard.dataset.pair;
      }) || {}).name;
      gameTimeout = window.setTimeout(function () {
        if (currentRound !== gameRound) return;
        firstCard.classList.add("is-matched");
        secondCard.classList.add("is-matched");
        gamePairs += 1;
        updateGameStats();
        gameMessage.textContent = "配對成功： " + pairName + "！";
        gameMessage.classList.remove("is-success");
        firstCard = null;
        secondCard = null;
        gameLocked = false;
        if (gamePairs === memoryPairs.length) {
          stopGameTimer();
          var isBest = !bestScore || gameMoves < Number(bestScore.moves) || (
            gameMoves === Number(bestScore.moves) && gameSeconds < Number(bestScore.seconds)
          );
          if (isBest) {
            bestScore = { moves: gameMoves, seconds: gameSeconds };
            writeStorage("mhp-memory-best-v1", bestScore);
            renderBestScore();
          }
          gameMessage.textContent =
            "六對全部配對完成！你用了 " + gameMoves + " 步、" + formatTime(gameSeconds) + (isBest ? "，刷新了最佳紀錄。" : "。");
          gameMessage.classList.add("is-success");
          showToast("文化圖騰全部歸位！");
        }
      }, 480);
    } else {
      gameMessage.textContent = "不是同一對，記住位置再試一次。";
      gameTimeout = window.setTimeout(function () {
        if (currentRound !== gameRound) return;
        firstCard.classList.remove("is-flipped");
        secondCard.classList.remove("is-flipped");
        firstCard.disabled = false;
        secondCard.disabled = false;
        firstCard.setAttribute("aria-label", "第 " + (Number(firstCard.dataset.index) + 1) + " 張牌，未翻開");
        secondCard.setAttribute("aria-label", "第 " + (Number(secondCard.dataset.index) + 1) + " 張牌，未翻開");
        firstCard = null;
        secondCard = null;
        gameLocked = false;
        gameMessage.textContent = "再翻兩張，把剛才的位置記下來。";
      }, 930);
    }
  }

  if (shuffleButton) {
    shuffleButton.addEventListener("click", function () {
      newMemoryGame();
      showToast("十二張文化牌已重新洗牌");
    });
  }
  newMemoryGame();

  var year = document.getElementById("year");
  if (year) year.textContent = "2027";
}());
