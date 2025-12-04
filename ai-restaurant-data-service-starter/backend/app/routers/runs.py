from fastapi import APIRouter
from app.services.etl import run_batch
from app.services.db import get_all_zipcodes

router = APIRouter()

@router.post("/run")
def run():

    zipcodes = get_all_zipcodes()

    summary = {
        "zipcodes": 0,
        "restaurants": 0,
        "menu_items": 0,
        "errors": 0
    }

    for zc in zipcodes:
        zipcode = zc["zipcode"]
        result = run_batch(zipcode)

        summary["zipcodes"] += 1
        summary["restaurants"] += result["restaurants"]
        summary["menu_items"] += result["menu_items"]

    return {"status": "ok", "summary": summary}