/* ═══════════════════════════════════════════════════════════════
   Word Formation Master — логика приложения
   Без зависимостей: чистый JavaScript (ES2017+)
   ═══════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  /* ─────────────────────────── ДАННЫЕ ─────────────────────────── */

  // Существительные: глагол → существительное
  const NOUNS = [
    ["achieve", "achievement"],
    ["agree", "agreement"],
    ["announce", "announcement"],
    ["argue", "argument"],
    ["arrange", "arrangement"],
    ["develop", "development"],
    ["encourage", "encouragement"],
    ["equip", "equipment"],
    ["excite", "excitement"],
    ["govern", "government"],
    ["improve", "improvement"],
    ["require", "requirement"],
    ["amaze", "amazement"],
    ["amuse", "amusement"],
    ["disappoint", "disappointment"]
  ];

  // Прилагательные и наречия: существительное → прилаг. → наречие
  const ADJECTIVES = [
    ["science", "scientific", "scientifically"],
    ["hero", "heroic", "heroically"],
    ["poet", "poetic", "poetically"],
    ["drama", "dramatic", "dramatically"],
    ["icon", "iconic", "iconically"],
    ["energy", "energetic", "energetically"],
    ["economy", "economic", "economically"],
    ["practice", "practical", "practically"],
    ["type", "typical", "typically"],
    ["enthusiasm", "enthusiastic", "enthusiastically"]
  ];

  // Глаголы: основа → глагол (en- / -en)
  const VERBS = [
    ["able", "enable"],
    ["rich", "enrich"],
    ["large", "enlarge"],
    ["danger", "endanger"],
    ["sure", "ensure"],
    ["courage", "encourage"],
    ["circle", "encircle"],
    ["power", "empower"],
    ["bright", "brighten"],
    ["broad", "broaden"],
    ["dark", "darken"],
    ["deep", "deepen"],
    ["less", "lessen"],
    ["light", "lighten"],
    ["short", "shorten"],
    ["strong", "strengthen"],
    ["wide", "widen"],
    ["worse", "worsen"]
  ];

  // Карточки: [лицевая сторона, производное, метка части речи, тип]
  const CARDS = [
    ...NOUNS.map(([from, to]) => [from, to, "noun", "nouns"]),
    ...ADJECTIVES.map(([from, adj, adv]) => [from, adj + " / " + adv, "adj · adv", "adjectives"]),
    ...VERBS.map(([from, to]) => [from, to, "verb", "verbs"])
  ];

  // Упражнения: {{HINT}} — место для ответа
  const EXERCISES = [
    {
      text: "Several {{GOVERN}} have introduced new safety {{REQUIRE}}. The news was {{PRACTICE}} unnoticed by the public.",
      answers: ["governments", "requirements", "practically"]
    },
    {
      text: "All his latest {{ACHIEVE}} were praised and a formal {{AGREE}} was signed.",
      answers: ["achievements", "agreement"]
    },
    {
      text: "With the new {{EQUIP}} in place, the students had real {{EXCITE}} and worked {{ENERGY}} to {{RICH}} the project.",
      answers: ["equipment", "excitement", "energetically", "enrich"]
    },
    {
      text: "After several {{ARGUE}}, an {{ARRANGE}} was reached. It really {{STRONG}} the team.",
      answers: ["arguments", "arrangement", "strengthened"]
    },
    {
      text: "To our {{AMAZE}}, the new park was not at all interesting, and the children's {{DISAPPOINT}} was {{DRAMA}} obvious.",
      answers: ["amazement", "disappointment", "dramatically"]
    },
    {
      text: "The {{SCIENCE}} community praised the {{HERO}} efforts of the rescue team.",
      answers: ["scientific", "heroic"]
    },
    {
      text: "The rescuers acted {{HERO}} and gave everyone great {{ENCOURAGE}}.",
      answers: ["heroically", "encouragement"]
    },
    {
      text: "Her {{POET}} language and the {{DRAMA}} tension made the novel {{ICON}}.",
      answers: ["poetic", "dramatic", "iconic"]
    },
    {
      text: "The debate was {{ENERGY}} and focused on {{ECONOMY}} growth.",
      answers: ["energetic", "economic"]
    },
    {
      text: "The minister spoke {{ENERGY}} about the need to {{STRONG}} cooperation.",
      answers: ["energetically", "strengthen"]
    },
    {
      text: "It is {{TYPE}} for such solutions to be {{PRACTICE}} impossible to implement without extra funding.",
      answers: ["typical", "practically"]
    },
    {
      text: "The volunteers worked {{ENTHUSIASM}}, and it surely is {{COURAGE}} others to do the same right now.",
      answers: ["enthusiastically", "encouraging"]
    },
    {
      text: "Digital tools have {{ABLE}} small businesses to grow, they also help to {{LARGE}} their market reach. Besides they support the {{DEVELOP}} of local communities.",
      answers: ["enabled", "enlarge", "development"]
    },
    {
      text: "We must {{SURE}} that the new rules do not {{DANGER}} wildlife. We should also {{COURAGE}} local communities to protect {{DANGER}} species.",
      answers: ["ensure", "endanger", "encourage", "endangered"]
    },
    {
      text: "The ancient city was {{CIRCLE}} by massive walls. This gave the rulers a {{POWER}} position and helped them {{STRONG}} their control.",
      answers: ["encircled", "powerful", "strengthen"]
    },
    {
      text: "It got dark and the lamps {{BRIGHT}} the street.",
      answers: ["brightened"]
    },
    {
      text: "The discussion has {{DEEP}} and {{BROAD}} the main topic of the story.",
      answers: ["deepened", "broadened"]
    },
    {
      text: "You can see that the new rules are {{LESS}} the burden and are {{SHORT}} waiting times.",
      answers: ["lessening", "shortening"]
    },
    {
      text: "The new policy aims to {{WIDE}} the scope of the program and to {{STRONG}} cooperation.",
      answers: ["widen", "strengthen"]
    },
    {
      text: "The results were {{SCIENCE}} analysed before the {{ANNOUNCE}} was made public, and the first {{IMPROVE}} are already visible.",
      answers: ["scientifically", "announcement", "improvements"]
    },
    {
      text: "She is {{TYPE}} very {{ENTHUSIASM}} about poetry and reads verses {{POET}}.",
      answers: ["typically", "enthusiastic", "poetically"]
    },
    {
      text: "The project aims to {{POWER}} women {{ECONOMY}} and bring a lot of {{IMPROVE}}.",
      answers: ["empower", "economically", "improvements"]
    },
    {
      text: "The sky began to {{LIGHT}} as the sun rose, and his mood started to {{WORSE}}.",
      answers: ["lighten", "worsen"]
    }
  ];

  // Викторина: вопрос, варианты, индекс правильного ответа
  const QUIZ = [
    ["Several ___ have introduced new safety rules.", ["govern", "governments", "government"], 1],
    ["All his latest ___ were praised.", ["achievement", "achievements", "achieving"], 1],
    ["The students worked ___ to enrich the project.", ["energetic", "energy", "energetically"], 2],
    ["After several ___ an arrangement was reached.", ["argue", "argument", "arguments"], 2],
    ["The children's disappointment was ___ obvious.", ["drama", "dramatic", "dramatically"], 2],
    ["The ___ community praised the rescue team.", ["science", "scientific", "scientifically"], 1],
    ["The rescuers acted ___ and gave everyone encouragement.", ["heroic", "heroically", "hero"], 1],
    ["The debate was ___ and focused on economic growth.", ["energy", "energetic", "energetically"], 1],
    ["Digital tools have ___ small businesses to grow.", ["able", "enabled", "enabling"], 1],
    ["We must ___ that the new rules do not endanger wildlife.", ["sure", "ensure", "ensuring"], 1],
    ["The ancient city was ___ by massive walls.", ["circle", "encircled", "encircling"], 1],
    ["The discussion has ___ and broadened the main topic.", ["deep", "deepen", "deepened"], 2],
    ["The results were ___ analysed before the announcement.", ["science", "scientific", "scientifically"], 2],
    ["The project aims to ___ women economically.", ["power", "empower", "empowered"], 1],
    ["His mood started to ___ as the sun rose.", ["worse", "worsen", "worsened"], 1]
  ];

  const TOTAL_BLANKS = EXERCISES.reduce((sum, ex) => sum + ex.answers.length, 0);
  const STORAGE = {
    theme: "wfm-theme",
    tab: "wfm-tab",
    exerciseBest: "wfm-exercise-best",
    quizBest: "wfm-quiz-best"
  };

  /* ─────────────────────────── УТИЛИТЫ ─────────────────────────── */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const normalize = (value) =>
    value
      .toLowerCase()
      .replace(/[’`]/g, "'")
      .replace(/\s+/g, " ")
      .trim();

  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const shuffle = (array) => {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const readNumber = (key) => {
    try {
      const value = Number(localStorage.getItem(key));
      return Number.isFinite(value) ? value : 0;
    } catch (error) {
      return 0;
    }
  };

  const saveNumber = (key, value) => {
    try {
      localStorage.setItem(key, String(value));
    } catch (error) {
      /* localStorage может быть недоступен — не критично */
    }
  };

  const readSetting = (key) => {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  };

  const saveSetting = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      /* игнорируем */
    }
  };

  let toastTimer = null;
  const toast = (message) => {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("is-visible"));
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove("is-visible");
      window.setTimeout(() => {
        el.hidden = true;
      }, 320);
    }, 2400);
  };

  // Озвучивание слова (если браузер поддерживает)
  const speak = (word) => {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      /* молча пропускаем */
    }
  };

  /* ─────────────────────────── ТЕМА ─────────────────────────── */

  const themeToggle = $("#theme-toggle");
  const themeIcon = $(".theme-toggle__icon");
  const themeMeta = $('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    if (themeIcon) themeIcon.textContent = isDark ? "☀️" : "🌙";
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
      themeToggle.setAttribute("title", isDark ? "Светлая тема" : "Тёмная тема");
    }
    if (themeMeta) themeMeta.setAttribute("content", isDark ? "#171330" : "#667eea");
  };

  const initialTheme =
    readSetting(STORAGE.theme) ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      saveSetting(STORAGE.theme, next);
    });
  }

  /* ─────────────────────────── ВКЛАДКИ ─────────────────────────── */

  const tabs = $$(".tab");
  const panels = $$(".panel");

  const activateTab = (name, { focus = false, persist = true } = {}) => {
    const target = tabs.find((tab) => tab.dataset.tab === name);
    if (!target) return;

    tabs.forEach((tab) => {
      const active = tab === target;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    panels.forEach((panel) => {
      const active = panel.id === "panel-" + name;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });

    if (focus) target.focus();
    if (persist) saveSetting(STORAGE.tab, name);

    // Плавно показываем начало раздела при переключении
    if (window.scrollY > 220) {
      const nav = $(".nav-wrap");
      const offset = (nav ? nav.getBoundingClientRect().bottom : 0) + 18;
      const top = (panelTop(name) || 0) - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const panelTop = (name) => {
    const panel = $("#panel-" + name);
    return panel ? panel.getBoundingClientRect().top + window.scrollY : 0;
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.tab));
    tab.addEventListener("keydown", (event) => {
      const currentIndex = tabs.indexOf(tab);
      let nextIndex = null;
      if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex].dataset.tab, { focus: true });
      }
    });
  });

  const savedTab = readSetting(STORAGE.tab);
  const hashTab = (window.location.hash || "").replace("#", "");
  const startTab = tabs.some((tab) => tab.dataset.tab === hashTab)
    ? hashTab
    : tabs.some((tab) => tab.dataset.tab === savedTab)
      ? savedTab
      : "theory";

  activateTab(startTab, { persist: false });

  // Переход по хэшу (например, #quiz) без перезагрузки
  window.addEventListener("hashchange", () => {
    const name = (window.location.hash || "").replace("#", "");
    if (tabs.some((tab) => tab.dataset.tab === name)) activateTab(name, { persist: false });
  });

  /* ─────────────────────────── ТЕОРИЯ ─────────────────────────── */

  const wordRow = (from, to) =>
    '<li>' +
      '<button type="button" class="word-list__from" data-speak="' + escapeHtml(to) + '">' + escapeHtml(from) + "</button>" +
      '<span class="word-list__arrow" aria-hidden="true">→</span>' +
      '<button type="button" class="word-list__to" data-speak="' + escapeHtml(to) + '">' + escapeHtml(to) + "</button>" +
    "</li>";

  const fillTheory = () => {
    const nouns = $("#theory-nouns");
    const adjectives = $("#theory-adjectives");
    const verbs = $("#theory-verbs");

    if (nouns) nouns.innerHTML = NOUNS.map(([from, to]) => wordRow(from, to)).join("");

    if (adjectives) {
      adjectives.innerHTML = ADJECTIVES.map(([from, adj, adv]) => {
        const target = adj + " · " + adv;
        return (
          "<li>" +
            '<button type="button" class="word-list__from" data-speak="' + escapeHtml(adj) + '">' + escapeHtml(from) + "</button>" +
            '<span class="word-list__arrow" aria-hidden="true">→</span>' +
            '<button type="button" class="word-list__to" data-speak="' + escapeHtml(adv) + '">' + escapeHtml(target) + "</button>" +
          "</li>"
        );
      }).join("");
    }

    if (verbs) verbs.innerHTML = VERBS.map(([from, to]) => wordRow(from, to)).join("");
  };

  fillTheory();

  // Клик по слову — произносим производное
  $$(".word-list").forEach((list) => {
    list.addEventListener("click", (event) => {
      const button = event.target.closest("[data-speak]");
      if (!button) return;
      speak(button.dataset.speak);
    });
  });

  /* ─────────────────────────── КАРТОЧКИ ─────────────────────────── */

  const cardsGrid = $("#cards-grid");
  const cardsOpened = $("#cards-opened");
  const cardsProgress = $("#cards-progress");
  const openedCards = new Set();

  const updateCardsProgress = () => {
    const opened = openedCards.size;
    if (cardsOpened) cardsOpened.textContent = String(opened);
    if (cardsProgress) cardsProgress.style.width = (opened / CARDS.length) * 100 + "%";
  };

  const renderCards = (list) => {
    if (!cardsGrid) return;
    openedCards.clear();
    updateCardsProgress();

    cardsGrid.innerHTML = list
      .map(([front, back, tag], index) => {
        const longClass = back.length > 18 ? " flip-card__word--long" : "";
        return (
          '<button class="flip-card" type="button" aria-pressed="false" aria-label="' +
            escapeHtml(front + " — перевернуть карточку") + '" data-front="' + escapeHtml(front) + '">' +
            '<span class="flip-card__inner">' +
              '<span class="flip-card__face flip-card__front">' +
                '<span class="flip-card__hint">исходное</span>' +
                '<span class="flip-card__word">' + escapeHtml(front) + "</span>" +
                '<span class="flip-card__tag">' + escapeHtml(tag) + "</span>" +
              "</span>" +
              '<span class="flip-card__face flip-card__back">' +
                '<span class="flip-card__hint">производное</span>' +
                '<span class="flip-card__word' + longClass + '">' + escapeHtml(back) + "</span>" +
                '<span class="flip-card__tag">нажми ещё раз</span>' +
              "</span>" +
            "</span>" +
          "</button>"
        );
      })
      .join("");

    // Счётчик открытых карточек
    cardsGrid.querySelectorAll(".flip-card").forEach((card) => {
      card.addEventListener("click", () => {
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(flipped));
        if (flipped) {
          openedCards.add(card.dataset.front);
          speak(card.dataset.front);
        } else {
          openedCards.delete(card.dataset.front);
        }
        updateCardsProgress();
      });
    });
  };

  renderCards(CARDS);

  const shuffleButton = $("#cards-shuffle");
  if (shuffleButton) {
    shuffleButton.addEventListener("click", () => {
      renderCards(shuffle(CARDS));
      toast("Карточки перемешаны 🔀");
    });
  }

  const resetCardsButton = $("#cards-reset");
  if (resetCardsButton) {
    resetCardsButton.addEventListener("click", () => {
      renderCards(CARDS);
      toast("Карточки перевёрнуты обратно 🔄");
    });
  }

  /* ─────────────────────────── УПРАЖНЕНИЯ ─────────────────────────── */

  const exercisesList = $("#exercises-list");
  const exerciseScore = $("#exercise-score");
  const exerciseBestLabel = $("#exercise-best");
  const exerciseProgress = $("#exercise-progress");
  const exercisesCheck = $("#exercises-check");
  const exercisesReset = $("#exercises-reset");
  const exercisesShuffle = $("#exercises-shuffle");

  let exerciseOrder = EXERCISES.map((_, index) => index);
  let exerciseBestPercent = readNumber(STORAGE.exerciseBest);

  const updateExerciseBestLabel = () => {
    if (exerciseBestLabel) {
      exerciseBestLabel.textContent =
        exerciseBestPercent > 0 ? "Лучший результат: " + exerciseBestPercent + "%" : "";
    }
  };

  const updateHeroBest = () => {
    const quizBest = readNumber(STORAGE.quizBest);
    const best = Math.max(exerciseBestPercent, quizBest);
    const heroBest = $("#hero-best");
    if (heroBest) heroBest.textContent = best + "%";
  };

  const updateExerciseScore = (correct) => {
    if (exerciseScore) {
      exerciseScore.textContent = "Правильно: " + correct + " / " + TOTAL_BLANKS;
      exerciseScore.classList.toggle("is-perfect", correct === TOTAL_BLANKS);
    }
    if (exerciseProgress) {
      exerciseProgress.style.width = (correct / TOTAL_BLANKS) * 100 + "%";
    }
  };

  const renderExercises = () => {
    if (!exercisesList) return;

    exercisesList.innerHTML = exerciseOrder
      .map((exerciseIndex, position) => {
        const exercise = EXERCISES[exerciseIndex];
        let blankIndex = 0;

        const sentence = exercise.text.replace(/\{\{([A-Z]+)\}\}/g, (_, hint) => {
          const answer = exercise.answers[blankIndex];
          const width = Math.max(8, Math.min(21, hint.length + 2));
          const input =
            '<span class="blank-wrap">' +
              '<input class="blank" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" ' +
                'style="--blank-width:' + width + 'ch" ' +
                'data-answer="' + escapeHtml(answer) + '" ' +
                'placeholder="' + escapeHtml(hint) + '" ' +
                'aria-label="Пропуск ' + (blankIndex + 1) + ', подсказка ' + escapeHtml(hint) + '" />' +
            "</span>";
          blankIndex += 1;
          return input;
        });

        return (
          '<article class="exercise" data-exercise="' + exerciseIndex + '">' +
            '<div class="exercise__head">' +
              '<span class="exercise__num" aria-hidden="true">' + (position + 1) + "</span>" +
            "</div>" +
            '<p class="exercise__text">' + sentence + "</p>" +
            '<p class="exercise__feedback" aria-live="polite"></p>' +
          "</article>"
        );
      })
      .join("");

    // Проверяем ответ по Enter
    $$(".blank", exercisesList).forEach((input) => {
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          const blanks = $$(".blank", exercisesList);
          const index = blanks.indexOf(input);
          if (index === blanks.length - 1) {
            checkExercises();
          } else if (blanks[index + 1]) {
            blanks[index + 1].focus();
          }
        }
      });
    });

    updateExerciseScore(0);
    updateExerciseBestLabel();
    updateHeroBest();
  };

  const checkExercises = () => {
    const blanks = $$(".blank", exercisesList);
    if (!blanks.length) return;

    let correct = 0;
    blanks.forEach((input) => {
      const isCorrect = normalize(input.value) === normalize(input.dataset.answer);
      input.classList.toggle("is-correct", isCorrect);
      input.classList.toggle("is-wrong", !isCorrect);
      if (isCorrect) {
        correct += 1;
        input.title = "Верно: " + input.dataset.answer;
      } else {
        input.title = "Правильный ответ: " + input.dataset.answer;
        input.setAttribute("aria-invalid", "true");
      }
    });

    $$(".exercise", exercisesList).forEach((card) => {
      card.classList.add("is-checked");
      const inputs = $$(".blank", card);
      const right = inputs.filter((input) => input.classList.contains("is-correct")).length;
      const feedback = $(".exercise__feedback", card);
      if (!feedback) return;

      if (right === inputs.length) {
        feedback.textContent = "✅ Всё верно — " + right + " из " + inputs.length;
        feedback.className = "exercise__feedback is-perfect";
      } else {
        const correctAnswers = inputs
          .filter((input) => !input.classList.contains("is-correct"))
          .map((input) => input.dataset.answer)
          .join(", ");
        feedback.textContent = "Правильно " + right + " из " + inputs.length + ". Проверь: " + correctAnswers;
        feedback.className = "exercise__feedback is-partial";
      }
    });

    updateExerciseScore(correct);

    const percent = Math.round((correct / TOTAL_BLANKS) * 100);
    if (percent > exerciseBestPercent) {
      exerciseBestPercent = percent;
      saveNumber(STORAGE.exerciseBest, percent);
      updateExerciseBestLabel();
      updateHeroBest();
    }

    if (correct === TOTAL_BLANKS) {
      toast("Идеально! Все " + TOTAL_BLANKS + " ответов верны 🎉");
    } else {
      toast("Верно " + correct + " из " + TOTAL_BLANKS + " — посмотри подсказки ниже 👇");
    }
  };

  const resetExercises = () => {
    $$(".blank", exercisesList).forEach((input) => {
      input.value = "";
      input.classList.remove("is-correct", "is-wrong");
      input.removeAttribute("title");
      input.removeAttribute("aria-invalid");
    });
    $$(".exercise", exercisesList).forEach((card) => {
      card.classList.remove("is-checked");
      const feedback = $(".exercise__feedback", card);
      if (feedback) {
        feedback.textContent = "";
        feedback.className = "exercise__feedback";
      }
    });
    updateExerciseScore(0);
    toast("Ответы очищены 🔄");
  };

  if (exercisesCheck) exercisesCheck.addEventListener("click", checkExercises);
  if (exercisesReset) exercisesReset.addEventListener("click", resetExercises);

  if (exercisesShuffle) {
    exercisesShuffle.addEventListener("click", () => {
      exerciseOrder = shuffle(exerciseOrder);
      renderExercises();
      toast("Упражнения перемешаны 🔀");
    });
  }

  renderExercises();

  /* ─────────────────────────── ВИКТОРИНА ─────────────────────────── */

  const quizList = $("#quiz-list");
  const quizCheck = $("#quiz-check");
  const quizReset = $("#quiz-reset");
  const quizProgress = $("#quiz-progress");
  const quizProgressLabel = $("#quiz-progress-label");
  const quizResult = $("#quiz-result");
  const quizResultScore = $("#quiz-result-score");
  const quizResultText = $("#quiz-result-text");

  let quizAnswers = new Array(QUIZ.length).fill(null);
  let quizBestPercent = readNumber(STORAGE.quizBest);

  const updateHeroBestQuiz = () => {
    const best = Math.max(exerciseBestPercent, quizBestPercent);
    const heroBest = $("#hero-best");
    if (heroBest) heroBest.textContent = best + "%";
  };

  const updateQuizProgress = () => {
    const answered = quizAnswers.filter((value) => value !== null).length;
    if (quizProgressLabel) quizProgressLabel.textContent = "Отвечено: " + answered + " / " + QUIZ.length;
    if (quizProgress) quizProgress.style.width = (answered / QUIZ.length) * 100 + "%";
  };

  const renderQuiz = () => {
    if (!quizList) return;
    quizAnswers = new Array(QUIZ.length).fill(null);
    updateQuizProgress();
    updateHeroBestQuiz();

    quizList.innerHTML = QUIZ.map(([question, options], qIndex) => {
      const optionsHtml = options
        .map(
          (option, oIndex) =>
            '<button class="quiz-option" type="button" data-q="' + qIndex + '" data-o="' + oIndex + '" ' +
              'aria-pressed="false">' +
              '<span class="quiz-option__radio" aria-hidden="true"></span>' +
              '<span class="quiz-option__label">' + escapeHtml(option) + "</span>" +
              '<span class="quiz-option__mark" aria-hidden="true"></span>' +
            "</button>"
        )
        .join("");

      return (
        '<article class="quiz-item" data-q="' + qIndex + '">' +
          '<p class="quiz-item__question">' +
            '<span class="quiz-item__num" aria-hidden="true">' + (qIndex + 1) + "</span>" +
            "<span>" + escapeHtml(question) + "</span>" +
          "</p>" +
          '<div class="quiz-options" role="group" aria-label="Вопрос ' + (qIndex + 1) + '">' + optionsHtml + "</div>" +
        "</article>"
      );
    }).join("");

    quizList.querySelectorAll(".quiz-option").forEach((button) => {
      button.addEventListener("click", () => {
        const qIndex = Number(button.dataset.q);
        const oIndex = Number(button.dataset.o);
        const item = button.closest(".quiz-item");
        if (!item || item.classList.contains("is-checked")) return;

        quizAnswers[qIndex] = oIndex;
        $$(".quiz-option", item).forEach((option) => {
          const selected = option === button;
          option.classList.toggle("is-selected", selected);
          option.setAttribute("aria-pressed", String(selected));
        });
        updateQuizProgress();
      });
    });

    if (quizResult) quizResult.hidden = true;
  };

  const checkQuiz = () => {
    const unanswered = quizAnswers.filter((value) => value === null).length;
    if (unanswered > 0) {
      toast("Ответь на все вопросы — осталось " + unanswered + " 🤔");
      const firstUnanswered = quizAnswers.findIndex((value) => value === null);
      const item = quizList && quizList.querySelector('.quiz-item[data-q="' + firstUnanswered + '"]');
      if (item) item.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    let correct = 0;

    QUIZ.forEach(([_, __, correctIndex], qIndex) => {
      const item = quizList.querySelector('.quiz-item[data-q="' + qIndex + '"]');
      if (!item) return;
      item.classList.add("is-checked");

      $$(".quiz-option", item).forEach((option) => {
        const oIndex = Number(option.dataset.o);
        option.disabled = true;
        const mark = $(".quiz-option__mark", option);

        if (oIndex === correctIndex) {
          option.classList.add("is-correct");
          if (mark) mark.textContent = "✓";
        } else if (oIndex === quizAnswers[qIndex]) {
          option.classList.add("is-wrong");
          if (mark) mark.textContent = "✕";
        }
      });

      if (quizAnswers[qIndex] === correctIndex) correct += 1;
    });

    const percent = Math.round((correct / QUIZ.length) * 100);
    let className = "is-bad";
    let message = "💪 Не сдавайся! Повтори теорию и карточки и попробуй снова.";

    if (percent >= 85) {
      className = "is-good";
      message = "🎉 Отлично! Ты мастер словообразования!";
    } else if (percent >= 60) {
      className = "is-ok";
      message = "👍 Хорошо! Ещё немного практики — и будет идеально.";
    }

    if (quizResult) {
      quizResult.hidden = false;
      quizResult.className = "quiz-result " + className;
    }
    if (quizResultScore) quizResultScore.textContent = percent + "%";
    if (quizResultText) quizResultText.textContent = message + " Верных ответов: " + correct + " из " + QUIZ.length + ".";

    if (percent > quizBestPercent) {
      quizBestPercent = percent;
      saveNumber(STORAGE.quizBest, percent);
      updateHeroBestQuiz();
    }

    toast("Результат: " + correct + " из " + QUIZ.length + " · " + percent + "%");

    if (quizResult) {
      quizResult.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  if (quizCheck) quizCheck.addEventListener("click", checkQuiz);
  if (quizReset) {
    quizReset.addEventListener("click", () => {
      renderQuiz();
      const panel = $("#panel-quiz");
      if (panel) {
        const nav = $(".nav-wrap");
        const offset = (nav ? nav.getBoundingClientRect().bottom : 0) + 18;
        window.scrollTo({ top: panel.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
      }
      toast("Викторина начата заново 🔄");
    });
  }

  renderQuiz();
  updateHeroBest();

  /* ─────────────────────────── СТАРТОВЫЙ ЭКРАН ─────────────────────────── */

  // Небольшая подсказка при первом визите
  let visited = false;
  try {
    visited = localStorage.getItem("wfm-visited") === "1";
    localStorage.setItem("wfm-visited", "1");
  } catch (error) {
    visited = true;
  }

  if (!visited) {
    window.setTimeout(() => {
      toast("Совет: начни с теории, затем проверь себя на карточках 👋");
    }, 700);
  }
})();
