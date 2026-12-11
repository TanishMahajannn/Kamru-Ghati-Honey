from fastapi.testclient import TestClient

from server import app


client = TestClient(app)


def test_api_root():
    response = client.get("/api/")
    assert response.status_code == 200
    data = response.json()
    assert data["message"] == "Kamru Ghati Honey API"


def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "kamru-ghati-honey"}
