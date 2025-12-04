import os
from supabase import create_client, Client

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# ---------------------------
# ZIPCODES
# ---------------------------
def get_all_zipcodes():
    try:
        result = supabase.table("zipcodes").select("*").eq("active", True).execute()
        return result.data or []
    except Exception as e:
        print("DB Error (get_all_zipcodes):", e)
        return []

# ---------------------------
# RESTAURANTS UPSERT
# ---------------------------
def upsert_restaurant(data: dict):
    try:
        result = supabase.table("restaurants").upsert(data, on_conflict="external_id").execute()
        if result.data:
            return result.data[0]["id"]
        return None
    except Exception as e:
        print("DB Error (restaurant):", e)
        return None

# ---------------------------
# MENU ITEMS UPSERT
# ---------------------------
def upsert_menu_item(data: dict):
    try:
        result = supabase.table("menu_items").upsert(
            data, on_conflict="restaurant_id,item_name"
        ).execute()
        if result.data:
            return result.data[0]["id"]
        return None
    except Exception as e:
        print("DB Error (menu item):", e)
        return None

# ---------------------------
# FETCH ALL RESTAURANTS (correct)
# ---------------------------
def get_all_restaurants():
    try:
        result = supabase.table("restaurants").select("*").execute()
        return result.data or []
    except Exception as e:
        print("DB Error (get_all_restaurants):", e)
        return []

def get_menu_items_for_restaurant(restaurant_id: int):
    try:
        result = (
            supabase.table("menu_items")
            .select("*")
            .eq("restaurant_id", restaurant_id)
            .execute()
        )
        return result.data or []
    except Exception as e:
        print("DB Error (get_menu_items_for_restaurant):", e)
        return []

def get_menu_for_restaurant(restaurant_id: int):
    try:
        res = (
            supabase
            .table("menu_items")
            .select("*")
            .eq("restaurant_id", restaurant_id)
            .execute()
        )
        return res.data or []
    except Exception as e:
        print("DB Error (get menu):", e)
        return []
    
def get_restaurant_by_id(restaurant_id: int):
    """Single restaurant details."""
    try:
        res = (
            supabase
            .table("restaurants")
            .select("*")
            .eq("id", restaurant_id)
            .single()
            .execute()
        )
        return res.data
    except Exception as e:
        print("DB Error (get_restaurant_by_id):", e)
        return None