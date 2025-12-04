# from dotenv import load_dotenv
# load_dotenv()

# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware

# # Import routers CLEANLY
# from app.routers import (
#     health,
#     runs,
#     restaurants,
#     restaurant_detail,
#     menu
# )

# app = FastAPI(title="AI Restaurant Data Service")

# # CORS for React
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:5173"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Register routers - ONE TIME each
# app.include_router(health.router, tags=["health"])
# app.include_router(runs.router, tags=["run"])
# app.include_router(restaurants.router, tags=["restaurants"])
# app.include_router(restaurant_detail.router, tags=["restaurant"])
# app.include_router(menu.router, tags=["menu"])

from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import health, runs, restaurants, restaurant_detail, menu

app = FastAPI(title="AI Restaurant Data Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, tags=["health"])
app.include_router(runs.router, tags=["runs"])
app.include_router(restaurants.router, tags=["restaurants"])
app.include_router(restaurant_detail.router, tags=["restaurant"])
app.include_router(menu.router, tags=["menu"]) # ONLY ONCE