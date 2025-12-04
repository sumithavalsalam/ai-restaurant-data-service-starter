from app.services.parser import parse_menu_ai

lines = [
    "Chicken Biryani - $12.99",
    "Paneer Butter Masala $10.50",
    "Masala Dosa - $8.00",
    "Mango Lassi - $3.50",
]

items = parse_menu_ai("Test Restaurant", lines)
print(items)