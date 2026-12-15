# AdminPanel — Modern Admin Dashboard

A chic, professional admin panel dashboard built with **vanilla HTML, CSS and JavaScript** plus **Chart.js** — no build step, no framework, just open it and it runs.

**Live demo:** https://hell-developer.github.io/admin-panel-dashboard/

![AdminPanel dashboard preview](assets/screenshot.png)

## Features

- **Six views in one page** — Dashboard, Users, Orders, Products, Analytics and Settings, switched instantly with a single-page-app feel.
- **Dashboard overview** — four stat cards (Total Revenue, Active Users, Orders, Conversion Rate) with delta badges, a revenue line chart, a traffic-sources doughnut chart, a Recent Orders table, Top Products with progress bars and a Recent Users list.
- **Live order search** — the topbar search filters the orders tables in real time by order ID, customer, product or status.
- **Dark & light themes** — a blue-violet dark theme by default, with a one-click light theme. Charts re-render cleanly on every switch.
- **Bilingual EN / FA** — full English and Persian interface with automatic RTL/LTR direction switching.
- **Persistent preferences** — theme, language, notification and profile settings are saved in `localStorage`.
- **Collapsible, responsive sidebar** — collapses to icons on desktop and becomes an off-canvas menu on mobile.
- **Working settings** — profile form, notification toggle, dark-mode toggle and language switcher that actually take effect.
- **Zero image assets** — every icon is inline SVG; all data is realistic mock data defined in JavaScript.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 (custom properties, flexbox/grid, responsive) |
| Logic | Vanilla JavaScript (ES5-compatible, no dependencies) |
| Charts | [Chart.js 4](https://www.chartjs.org/) via CDN |

## Project Structure

```
admin-panel-dashboard/
├── index.html        # Page structure and all six views
├── css/
│   └── style.css     # Theme variables, layout, components, responsive rules
├── js/
│   └── app.js        # i18n dictionary, mock data, rendering, charts, events
├── LICENSE
└── README.md
```

## Run Locally

No installation or build step is required.

**Option 1 — just open it**

Open `index.html` directly in your browser.

**Option 2 — local server (recommended)**

```bash
python -m http.server 8000
```

Then visit http://localhost:8000 in your browser.

> Note: charts are loaded from a CDN, so an internet connection is needed for the charts to render. The rest of the dashboard works fully offline.

## Screenshots

Screenshots of the dark and light themes (English and Persian) will be added here. In the meantime, try the [live demo](https://hell-developer.github.io/admin-panel-dashboard/).

## Author

**Hell Developer** — Computer Engineering student building Android apps and open-source tools.
GitHub: [@hell-developer](https://github.com/hell-developer) · Telegram: [@postkandi_vpn](https://t.me/postkandi_vpn)

## License

Released under the [MIT License](LICENSE).

---

## فارسی

**AdminPanel** یک داشبورد مدیریت مدرن و حرفه‌ای است که با HTML، CSS و جاوااسکریپت خالص و کتابخانه Chart.js ساخته شده و به هیچ مرحله ساخت (Build) نیاز ندارد.

### امکانات

- شش بخش در یک صفحه: داشبورد، کاربران، سفارش‌ها، محصولات، تحلیل‌ها و تنظیمات
- کارت‌های آماری، نمودار خطی درآمد و نمودار دایره‌ای منابع ترافیک
- جستجوی زنده سفارش‌ها از نوار بالا
- تم تیره و روشن با یک کلیک؛ نمودارها هنگام تغییر تم دوباره رسم می‌شوند
- رابط دوزبانه انگلیسی/فارسی با تغییر خودکار جهت راست‌چین و چپ‌چین
- ذخیره ترجیحات (تم، زبان، اعلان‌ها و پروفایل) در مرورگر
- سایدبار جمع‌شونده و کاملاً واکنش‌گرا برای موبایل
- بدون هیچ عکس خارجی؛ همه آیکون‌ها SVG داخلی‌اند

### اجرا

کافی است فایل `index.html` را در مرورگر باز کنید، یا با دستور زیر یک سرور محلی اجرا کنید:

```bash
python -m http.server 8000
```

سپس آدرس http://localhost:8000 را باز کنید. نسخه آنلاین: https://hell-developer.github.io/admin-panel-dashboard/

### نویسنده

Hell Developer — دانشجوی مهندسی کامپیوتر. این پروژه تحت مجوز MIT منتشر شده است.
