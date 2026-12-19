# Frame · Пошук зображень

Домашнє завдання №11. Застосунок шукає горизонтальні фотографії через
[Pixabay API](https://pixabay.com/api/docs/). Натисни на мініатюру, щоб відкрити
велике фото. Гортай зображення стрілками, а для виходу натисни Esc.

## Запуск у VS Code

Потрібні Node.js LTS та власний ключ Pixabay. Увійди до свого облікового запису
й відкрий [документацію API](https://pixabay.com/api/docs/). Знайди значення
`key` у розділі **Search Images**.

1. Відкрий кореневу папку проєкту в VS Code.
2. Скопіюй `.env.example` у `.env.local` поруч із `package.json`.
3. У `.env.local` встав ключ після знака рівності в рядку
   `VITE_PIXABAY_API_KEY=`. Збережи файл.
4. У терміналі PowerShell запусти команди нижче.

```powershell
npm.cmd ci
npm.cmd run dev
```

Перейди за адресою, яку покаже Vite. Якщо змінюєш ключ, перезапусти сервер. Для
перевірки збірки виконай `npm.cmd run build`.

## Публікація на GitHub Pages

1. У репозиторії відкрий **Settings → Pages**. У полі **Source** вибери **GitHub
   Actions**.
2. Відкрий **Settings → Secrets and variables → Actions → New repository
   secret**. У **Name** введи `VITE_PIXABAY_API_KEY`, у **Secret** встав лише
   сам ключ.
3. Натисни **Add secret**, потім відправ код у гілку `main` разом із
   `.github/workflows/deploy.yml`. Якщо вже відправив код, відкрий **Actions →
   Build and deploy to GitHub Pages → Run workflow** і запусти збірку повторно.
4. Після успішної збірки відкрий сайт у **Settings → Pages** і перевір пошук.

**Видимість ключа.** Git ігнорує `.env.local`. Під час публікації GitHub Actions
передає ключ у Vite. Значення `VITE_*` потрапляють у клієнтський JavaScript,
тому відвідувачі сайту можуть побачити ключ та використати його ліміт.
Використовуй ключ для навчального проєкту. Для збереження ключа в таємниці
потрібні запити через власний сервер.
[Як Vite працює зі змінними середовища](https://vite.dev/guide/env-and-mode.html).

## Перевірка роботи

- Введи кілька пробілів і натисни Search. Запит не відправляється.
- Спробуй `ocean`, потім `flowers`. Нова галерея замінює попередню.
- Натисни на фото в новій галереї. Відкриється велике зображення.
- За відсутності збігів з'являється повідомлення iziToast.
- Під час запиту видно індикатор. Після завершення він зникає навіть у разі
  помилки.

## Код

- `src/js/pixabay-api.js` виконує запити Axios. Повторні пошуки в поточній
  вкладці використовують кеш відповідей до 24 годин або до перезавантаження.
- `src/js/render-functions.js` створює картки, оновлює GLightbox та керує
  індикатором.
- `src/main.js` обробляє форму, перевіряє результати й показує сповіщення.

Фотографії на стартовому екрані з [Pixabay](https://pixabay.com/) взято з
попереднього завдання. Індикатор Circle 01 із
[CSS Loaders](https://github.com/vineethtrv/css-loader) адаптовано в
`src/css/styles.css`.

## CSS Loaders license

```text
MIT License

Copyright (c) 2021 CSS Loaders

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
