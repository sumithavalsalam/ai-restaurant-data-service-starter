# AI Restaurant Data Service

An end-to-end project that scrapes restaurant data, stores it in Supabase, and exposes
a FastAPI backend and a React + Tailwind dashboard to explore restaurants and their menus.

## 1. Architecture

- *Data Store:* Supabase (PostgreSQL)
- *Backend API:* FastAPI
- *Scraping / ETL:* Python scripts (app/services/scraper.py, app/services/etl.py, etc.)
- *Frontend:* React (Vite) + React Router + Tailwind CSS
- *Folder layout:*

```text
ai-restaurant-data-service-starter/
├── backend/              # FastAPI app + ETL
│   ├── app/
│   │   ├── main.py
│   │   ├── routers/
│   │   │   ├── health.py
│   │   │   ├── runs.py
│   │   │   ├── restaurants.py
│   │   │   ├── restaurant_detail.py
│   │   │   └── menu.py
│   │   └── services/
│   │       └── db.py
│   └── requirements.txt
├── infrastructure/       # cron / edge-functions / Supabase config
└── restaurant-dashboard/ # React + Tailwind frontend
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── pages/
    │       ├── RestaurantPage.jsx
    │       └── MenuPage.jsx
    ├── index.html
    ├── package.json
    └── tailwind.config.js

    