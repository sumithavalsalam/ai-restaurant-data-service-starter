# from fastapi import APIRouter
# from app.services.db import supabase

# router = APIRouter()

# @router.get("/restaurant/{id}")
# def get_restaurant(id: int):
#     result = (
#         supabase.table("restaurants")
#         .select("*")
#         .eq("id", id)
#         .execute()
#     )
#     if result.data:
#         return result.data[0]
#     return {"error": "Restaurant not found"}
from fastapi import APIRouter, HTTPException
from app.services.db import get_restaurant_by_id

router = APIRouter()

@router.get("/restaurants/{restaurant_id}")
def get_restaurant(restaurant_id: int):
    restaurant = get_restaurant_by_id(restaurant_id)
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    return restaurant
