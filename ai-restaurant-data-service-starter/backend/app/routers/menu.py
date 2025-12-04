from fastapi import APIRouter
from app.services.db import get_menu_items_for_restaurant

router = APIRouter()

@router.get("/restaurants/{restaurant_id}/menu")
def get_menu(restaurant_id: int):
    """Return menu items for a given restaurant."""
    return get_menu_items_for_restaurant(restaurant_id)


# from dotenv import load_dotenv
# load_dotenv()

# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware

#from app.routers import health, runs, restaurants, restaurant_detail, menu

# app = FastAPI(title="AI Restaurant Data Service")

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:5173"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# app.include_router(health.router, tags=["health"])
# app.include_router(runs.router, tags=["runs"])
# app.include_router(restaurants.router, tags=["restaurants"])
# app.include_router(restaurant_detail.router, tags=["restaurant"])
#app.include_router(menu.router, tags=["menu"])