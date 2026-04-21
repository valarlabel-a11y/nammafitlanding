import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://valar-sandbox.preview.emergentagent.com").rstrip("/")
TIMEOUT = 90


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Root ----------
def test_root(client):
    r = client.get(f"{BASE_URL}/api/", timeout=30)
    assert r.status_code == 200
    assert r.json() == {"message": "ValarFit API online"}


# ---------- Size recommendation happy path ----------
def _validate_response(data):
    assert set(["recommended_size", "confidence", "explanation"]).issubset(data.keys())
    assert data["recommended_size"] in {"XS", "S", "M", "L", "XL", "XXL"}
    assert isinstance(data["confidence"], int)
    assert 0 <= data["confidence"] <= 100
    assert isinstance(data["explanation"], str) and data["explanation"].strip() != ""


def test_size_recommendation_happy(client):
    payload = {
        "height_cm": 178,
        "weight_kg": 74,
        "fit_preference": "regular",
        "garment_type": "t-shirt",
    }
    r = client.post(f"{BASE_URL}/api/size-recommendation", json=payload, timeout=TIMEOUT)
    assert r.status_code == 200, r.text
    _validate_response(r.json())


@pytest.mark.parametrize("payload", [
    {"height_cm": 200, "weight_kg": 110, "fit_preference": "relaxed", "garment_type": "hoodie"},
    {"height_cm": 155, "weight_kg": 48, "fit_preference": "slim", "garment_type": "t-shirt"},
    {"height_cm": 188, "weight_kg": 95, "fit_preference": "regular", "garment_type": "jacket"},
])
def test_size_recommendation_edge(client, payload):
    r = client.post(f"{BASE_URL}/api/size-recommendation", json=payload, timeout=TIMEOUT)
    assert r.status_code == 200, r.text
    _validate_response(r.json())


# ---------- Validation 422 ----------
@pytest.mark.parametrize("payload", [
    {"height_cm": 100, "weight_kg": 70, "fit_preference": "regular"},   # height too low
    {"height_cm": 250, "weight_kg": 70, "fit_preference": "regular"},   # height too high
    {"height_cm": 175, "weight_kg": 20, "fit_preference": "regular"},   # weight too low
    {"height_cm": 175, "weight_kg": 250, "fit_preference": "regular"},  # weight too high
])
def test_size_recommendation_validation(client, payload):
    r = client.post(f"{BASE_URL}/api/size-recommendation", json=payload, timeout=30)
    assert r.status_code == 422, r.text
