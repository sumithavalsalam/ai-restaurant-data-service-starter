# from fastapi import APIRouter
# from app.services.db import get_all_restaurants   # use ONLY this

# router = APIRouter()

# @router.get("/restaurants")
# def get_restaurants():
#     """Return all restaurants from Supabase."""
#     return get_all_restaurants()

from fastapi import APIRouter
from app.services.db import get_all_restaurants

router = APIRouter()

@router.get("/restaurants")
def get_restaurants():
    """Return all restaurants from Supabase."""
    return get_all_restaurants()