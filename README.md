# 🧩 Word Formation Master

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-667eea?style=for-the-badge&logo=github)](https://kuchurtep-cpu.github.io/word-formation-app/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/ru/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/ru/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/ru/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-22a06b?style=for-the-badge)](LICENSE)

**Интерактивный тренажёр английского словообразования** для школьников и студентов.
Одна страница, четыре режима и никаких зависимостей — только HTML, CSS и чистый JavaScript.

> **Живая версия:** <https://kuchurtep-cpu.github.io/word-formation-app/>

![Скриншот приложения](screenshot.jpg)

## ✨ Возможности

- **📖 Теория** — три блока с суффиксами и словоформами: существительные (`-ment`, `-ance`, `-tion`),
  прилагательные и наречия (`-ic`, `-ical`, `-ically`), глаголы (`en-` / `-en`).
  Клик по слову озвучивает его (Web Speech API).
- **🃏 Карточки** — 43 flip-карточки с 3D-анимацией, счётчиком открытых и перемешиванием.
- **✏️ Упражнения** — 23 предложения и 58 пропусков. Проверка без учёта регистра,
  подсветка верных/неверных ответов, подсказки с правильными формами, счётчик и прогресс.
- **🏆 Викторина** — 15 вопросов с вариантами ответа, подсветка результата и итоговый баннер
  (≥ 85 % — отлично, ≥ 60 % — хорошо, ниже — стоит повторить теорию).
- **🌙 Тёмная тема** — переключатель с запоминанием выбора.
- **💾 Прогресс** — лучшие результаты упражнений и викторины сохраняются в `localStorage`.
- **📱 Адаптивность** — сетки `auto-fit` / `auto-fill`, удобно на телефоне и десктопе.
- **♿ Доступность** — семантическая разметка, ARIA-атрибуты, работа с клавиатуры,
  поддержка `prefers-reduced-motion`.

## 🚀 Как использовать

1. Откройте [живую версию](https://kuchurtep-cpu.github.io/word-formation-app/).
2. Начните с раздела **«Теория»** — повторите суффиксы.
3. Закрепите материал на **«Карточках»**.
4. Проверьте себя в **«Упражнениях»** и **«Викторине»**.

В упражнениях можно перемещаться по пропускам клавишей `Enter`, а в викторине —
выбирать вариант кликом или с клавиатуры.

## 💻 Локальный запуск

```bash
git clone https://github.com/kuchurtep-cpu/word-formation-app.git
cd word-formation-app
```

Затем просто откройте `index.html` в браузере — сборка и сервер не нужны.

При желании запустите локальный сервер:

```bash
# Python 3
python -m http.server 8000

# или Node.js
npx serve .
```

## 📁 Структура проекта

```
word-formation-app/
├── index.html          # разметка: шапка, навигация, 4 раздела
├── style.css           # оформление, тёмная тема, адаптивность, анимации
├── script.js           # данные и логика: карточки, упражнения, викторина
├── screenshot.jpg      # скриншот для README
├── LICENSE             # лицензия MIT
├── .nojekyll           # отключает обработку Jekyll на GitHub Pages
└── README.md           # этот файл
```

## 🛠 Технологии

- **HTML5** — семантическая разметка, ARIA, `<meta>` для мобильных устройств.
- **CSS3** — custom properties, Grid, Flexbox, 3D-трансформации, `color-mix`, `backdrop-filter`.
- **Vanilla JavaScript (ES2017+)** — без фреймворков, CDN и сборщиков.
- **Web Speech API** — необязательное озвучивание слов.
- **localStorage** — тема и лучшие результаты.

## 🌐 Деплой на GitHub Pages

Репозиторий уже настроен на публикацию из ветки `main`, папка `/ (root)`.
Чтобы повторить для своего форка:

1. Форкните репозиторий или создайте новый.
2. Загрузите файлы в ветку `main`.
3. Откройте **Settings → Pages**.
4. В блоке **Build and deployment** выберите **Source: Deploy from a branch**,
   ветку **`main`** и папку **`/ (root)`**.
5. Сохраните — через минуту сайт будет доступен по адресу
   `https://<username>.github.io/word-formation-app/`.

## ✅ Проверено

- [x] Все 4 раздела переключаются, активная вкладка доступна с клавиатуры.
- [x] 43 карточки переворачиваются и считаются.
- [x] 23 упражнения (58 пропусков) проверяются, счётчик и прогресс работают.
- [x] 15 вопросов викторины подсвечиваются, баннер считается по проценту.
- [x] Адаптивная вёрстка, тёмная тема, сохранение результатов.
- [x] Нет ошибок в консоли браузера.

## 📄 Лицензия

Проект распространяется по лицензии [MIT](LICENSE).
Можно свободно использовать, изменять и дополнять — например, добавлять новые слова и упражнения.
