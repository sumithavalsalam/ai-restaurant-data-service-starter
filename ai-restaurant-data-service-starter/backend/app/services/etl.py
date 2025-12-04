from app.services.discovery import discover_restaurants
from app.services.scraper import scrape_menu, extract_menu_lines
from app.services.parser import parse_menu_ai
from app.services.db import upsert_restaurant, upsert_menu_item
from loguru import logger


def run_batch(zipcode: str):
    """
    ETL pipeline for one zipcode:
    - Discover restaurants using Google Places API
    - Insert/update restaurants into Supabase
    - Scrape each website for menu
    - Extract item lines
    - Parse items & prices (AI)
    - Insert menu items into Supabase
    """

    logger.info(f"Running ETL for zipcode: {zipcode}")

    # 1. Discover restaurants
    restaurants = discover_restaurants(zipcode)
    logger.info(f"Discovered {len(restaurants)} restaurants for zipcode {zipcode}")

    saved_restaurants = 0
    saved_menu_items = 0

    for r in restaurants:

        # ---------------------------------------------------------
        # STORE RESTAURANT IN SUPABASE
        # ---------------------------------------------------------
        restaurant_id = upsert_restaurant(r)
        saved_restaurants += 1
        logger.info(f"Saved restaurant: {r.get('name')} (ID: {restaurant_id})")

        if not restaurant_id:
            logger.warning(f"Restaurant {r.get('name')} not saved — skipping menu")
            continue

        # ---------------------------------------------------------
        # SCRAPE MENU FROM WEBSITE
        # ---------------------------------------------------------
        html = scrape_menu(r)

        if not html:
            logger.warning(f"No HTML scraped for {r.get('name')} — skipping menu")
            continue

        # ---------------------------------------------------------
        # EXTRACT TEXT LINES WITH PRICES
        # ---------------------------------------------------------
        lines = extract_menu_lines(html)

        if not lines:
            logger.warning(f"No price lines found for {r.get('name')}")
            continue

        # ---------------------------------------------------------
        # PARSE MENU ITEMS WITH AI
        # ---------------------------------------------------------
        menu_items = parse_menu_ai(r.get("name"), lines)
        logger.info(f"Parsed {len(menu_items)} items for {r.get('name')}")

        if not menu_items:
            continue

        # ---------------------------------------------------------
        # STORE MENU ITEMS IN SUPABASE
        # ---------------------------------------------------------
        for item in menu_items:
            upsert_menu_item(
                {
                    "restaurant_id": restaurant_id,
                    "item_name": item["item_name"],
                    "price": item["price"],
                    "currency": item.get("currency", "USD"),
                    "category": item.get("category"),
                }
            )
            saved_menu_items += 1

    # ---------------------------------------------------------
    # FINAL SUMMARY
    # ---------------------------------------------------------
    summary = {
        "zipcodes": 1,
        "restaurants": saved_restaurants,
        "menu_items": saved_menu_items,
        "errors": 0
    }

    logger.info(f"Batch complete for {zipcode}: {summary}")
    return summary