from fastapi.testclient import TestClient
from sqlmodel import Session
from backend.models import Device, MaintenanceLog

def test_create_device(client: TestClient):
    response = client.post(
        "/devices/",
        json={
            "name": "Test Device",
            "serial_number": "SN12345",
            "type": "Sensor",
            "location": "Zone A",
            "status": "normal"
        }
    )
    data = response.json()
    assert response.status_code == 200
    assert data["name"] == "Test Device"
    assert data["serial_number"] == "SN12345"
    assert data["id"] is not None

def test_read_devices(client: TestClient):
    # Create a device first
    client.post(
        "/devices/",
        json={
            "name": "Test Device 2",
            "serial_number": "SN67890",
            "type": "Motor",
            "location": "Zone B"
        }
    )
    
    response = client.get("/devices/")
    data = response.json()
    assert response.status_code == 200
    assert len(data) >= 1

def test_read_device_not_found(client: TestClient):
    response = client.get("/devices/999")
    assert response.status_code == 404

def test_update_device_status(client: TestClient):
    # Create device
    response = client.post(
        "/devices/",
        json={
            "name": "Status Update Device",
            "serial_number": "STAT123",
            "type": "Switch",
            "location": "Zone C"
        }
    )
    device_id = response.json()["id"]
    
    # Update status
    response = client.patch(
        f"/devices/{device_id}",
        json={"status": "error"}
    )
    data = response.json()
    assert response.status_code == 200
    assert data["status"] == "error"

def test_create_maintenance_log(client: TestClient):
    # Create device
    response = client.post(
        "/devices/",
        json={
            "name": "Maint Device",
            "serial_number": "MAINT001",
            "type": "Pump",
            "location": "Zone D"
        }
    )
    device_id = response.json()["id"]
    
    # Create log
    response = client.post(
        "/maintenance/",
        json={
            "device_id": device_id,
            "description": "Fixed pump leak",
            "technician": "Alice"
        }
    )
    data = response.json()
    assert response.status_code == 200
    assert data["description"] == "Fixed pump leak"
    assert data["device_id"] == device_id

def test_scan_device(client: TestClient):
    # Create device
    client.post(
        "/devices/",
        json={
            "name": "Scan Device",
            "serial_number": "SCAN_QR_CODE",
            "type": "Scanner",
            "location": "Zone E"
        }
    )
    
    response = client.get("/devices/scan/SCAN_QR_CODE")
    data = response.json()
    assert response.status_code == 200
    assert data["serial_number"] == "SCAN_QR_CODE"

def test_scan_device_not_found(client: TestClient):
    response = client.get("/devices/scan/NON_EXISTENT_CODE")
    assert response.status_code == 404
