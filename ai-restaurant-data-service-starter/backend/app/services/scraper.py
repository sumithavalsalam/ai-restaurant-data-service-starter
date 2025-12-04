import httpx
from bs4 import BeautifulSoup

def scrape_menu(restaurant):
    website = restaurant.get("website")
    if not website:
        return ""

    try:
        response = httpx.get(website, timeout=10)
        html = response.text
    except Exception as e:
        return ""

    return html


def extract_menu_lines(html):
    if not html:
        return []

    soup = BeautifulSoup(html, "html.parser")
    text = soup.get_text(separator="\n")

    lines = []
    for line in text.split("\n"):
        if "$" in line:   # detect price lines
            lines.append(line.strip())

    return lines
