from dotenv import load_dotenv

load_dotenv()

import os
import json
import re
import openai
from loguru import logger

# Read API key from environment
openai.api_key = os.getenv("OPENAI_API_KEY")


def parse_menu_regex(lines):
    """
    Simple regex-based parser.
    We keep this as a fallback when AI is not available.
    """
    items = []

    for ln in lines:
        # match “Something ... $12.99”
        match = re.search(r"(.?)[\s\-–]\$(\d+(?:\.\d{1,2})?)", ln)
        if not match:
            continue

        name = match.group(1).strip()
        try:
            price = float(match.group(2))
        except ValueError:
            continue

        items.append(
            {
                "item_name": name,
                "price": price,
                "currency": "USD",
                "category": None,
            }
        )

    return items


def parse_menu_ai(restaurant_name: str, lines):
    """
    Use OpenAI to parse menu text into structured items.

    Input: list of text lines that contain prices.
    Output: list of dicts with keys: item_name, price, currency, category
    """
    # If no API key -> fallback to regex parser
    if not openai.api_key:
        logger.warning(
            "OPENAI_API_KEY not set; falling back to regex-based menu parser."
        )
        return parse_menu_regex(lines)

    if not lines:
        return []

    # Join lines into one text block
    menu_text = "\n".join(lines)

    system_prompt = (
        "You are an assistant that extracts structured restaurant menu items from text. "
        "Return ONLY valid JSON, no explanation."
    )

    user_prompt = f"""
The following text is menu content for the restaurant "{restaurant_name}".

Extract all menu items with:
- item_name (string)
- price (number, in USD; if not clear, skip item)
- currency (always "USD")
- category (like "Starters", "Mains", "Desserts", "Drinks" if you can infer, else null)

Return a JSON array like:
[
  {{"item_name": "...", "price": 12.5, "currency": "USD", "category": "Mains"}},
  ...
]

Menu text:
----------------
{menu_text}
----------------
"""

    try:
        response = openai.ChatCompletion.create(
            model="gpt-4o-mini",  # or "gpt-4o" if you have access
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            temperature=0,
        )

        content = response["choices"][0]["message"]["content"].strip()

        # Some models wrap JSON in json ... 
        if content.startswith("```"):
            content = content.strip("`")
            content = content.replace("json", "", 1).strip()

        data = json.loads(content)

        items = []
        if isinstance(data, list):
            for obj in data:
                try:
                    name = obj.get("item_name") or obj.get("name")
                    price = obj.get("price")
                    currency = obj.get("currency", "USD")
                    category = obj.get("category")

                    if not name or price is None:
                        continue

                    items.append(
                        {
                            "item_name": str(name).strip(),
                            "price": float(price),
                            "currency": currency or "USD",
                            "category": category,
                        }
                    )
                except Exception as e:
                    logger.warning(f"Skipping bad item from AI: {obj} ({e})")

        logger.info(f"AI parsed {len(items)} items for {restaurant_name}")
        return items

    except Exception as e:
        logger.error(f"AI menu parsing failed for {restaurant_name}: {e}")
        # Fallback to regex if AI fails
        return parse_menu_regex(lines)
