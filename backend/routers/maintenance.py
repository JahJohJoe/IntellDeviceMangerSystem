from typing import List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import Session, select
from ..database import get_session
from ..models import MaintenanceLog, MaintenanceLogCreate, MaintenanceLogRead, Device

router = APIRouter(prefix="/maintenance", tags=["maintenance"])

@router.post("/", response_model=MaintenanceLogRead)
def create_log(log: MaintenanceLogCreate, session: Session = Depends(get_session)):
    # Check if device exists
    device = session.get(Device, log.device_id)
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
        
    db_log = MaintenanceLog.from_orm(log)
    session.add(db_log)
    
    # Auto-update device status if needed (logic can be complex, keeping simple for now)
    # For example if log says "Fixed", maybe set status to normal?
    # For now, we rely on manual status update or explicit logic.
    
    session.commit()
    session.refresh(db_log)
    return db_log

@router.get("/device/{device_id}", response_model=List[MaintenanceLogRead])
def read_device_logs(device_id: int, session: Session = Depends(get_session)):
    statement = select(MaintenanceLog).where(MaintenanceLog.device_id == device_id).order_by(MaintenanceLog.date.desc())
    logs = session.exec(statement).all()
    return logs
