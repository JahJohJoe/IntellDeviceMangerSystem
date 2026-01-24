from typing import List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import Session, select
from ..database import get_session
from ..models import Device, DeviceCreate, DeviceRead, DeviceUpdate

router = APIRouter(prefix="/devices", tags=["devices"])

@router.post("/", response_model=DeviceRead)
def create_device(device: DeviceCreate, session: Session = Depends(get_session)):
    db_device = Device.from_orm(device)
    session.add(db_device)
    session.commit()
    session.refresh(db_device)
    return db_device

@router.get("/", response_model=List[DeviceRead])
def read_devices(
    offset: int = 0,
    limit: int = Query(default=100, le=100),
    session: Session = Depends(get_session)
):
    devices = session.exec(select(Device).offset(offset).limit(limit)).all()
    return devices

@router.get("/{device_id}", response_model=DeviceRead)
def read_device(device_id: int, session: Session = Depends(get_session)):
    device = session.get(Device, device_id)
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    return device

@router.patch("/{device_id}", response_model=DeviceRead)
def update_device(device_id: int, device: DeviceUpdate, session: Session = Depends(get_session)):
    db_device = session.get(Device, device_id)
    if not db_device:
        raise HTTPException(status_code=404, detail="Device not found")
    
    device_data = device.dict(exclude_unset=True)
    for key, value in device_data.items():
        setattr(db_device, key, value)
        
    session.add(db_device)
    session.commit()
    session.refresh(db_device)
    return db_device

@router.get("/scan/{serial_number}", response_model=DeviceRead)
def scan_device(serial_number: str, session: Session = Depends(get_session)):
    statement = select(Device).where(Device.serial_number == serial_number)
    results = session.exec(statement)
    device = results.first()
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    return device
