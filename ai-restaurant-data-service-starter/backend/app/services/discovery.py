import os
import httpx

GOOGLE_API_KEY = os.getenv("GOOGLE_MAPS_API_KEY")


def get_place_details(place_id):
    url = "https://maps.googleapis.com/maps/api/place/details/json"
    params = {
        "place_id": place_id,
        "fields": "website",
        "key": GOOGLE_API_KEY
    }

    response = httpx.get(url, params=params).json()
    result = response.get("result", {})
    return result.get("website")


def discover_restaurants(zipcode):
    url = "https://maps.googleapis.com/maps/api/place/textsearch/json"
    params = {
        "query": f"restaurants in {zipcode}",
        "key": GOOGLE_API_KEY
    }

    response = httpx.get(url, params=params).json()
    results = response.get("results", [])

    restaurants = []
    for r in results:
        place_id = r.get("place_id")

        website = get_place_details(place_id) if place_id else None

        restaurants.append({
            "name": r.get("name"),
            "address": r.get("formatted_address"),
            "zipcode": zipcode,
            "rating": r.get("rating"),
            "source": "google",
            "external_id": place_id,
            "website": website
        })

    return restaurants