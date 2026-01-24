from typing import Optional, List
from datetime import datetime
from sqlmodel import Field, SQLModel, Relationship

class DeviceBase(SQLModel):
    name: str = Field(index=True)
    serial_number: str = Field(unique=True, index=True)
    type: str
    location: str
    status: str = Field(default="normal") # normal, warning, error, maintenance
    purchase_date: Optional[datetime] = None

class Device(DeviceBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    
    logs: List["MaintenanceLog"] = Relationship(back_populates="device")

class DeviceCreate(DeviceBase):
    pass

class DeviceRead(DeviceBase):
    id: int

class DeviceUpdate(SQLModel):
    name: Optional[str] = None
    serial_number: Optional[str] = None
    type: Optional[str] = None
    location: Optional[str] = None
    status: Optional[str] = None
    purchase_date: Optional[datetime] = None

class MaintenanceLogBase(SQLModel):
    device_id: int = Field(foreign_key="device.id")
    date: datetime = Field(default_factory=datetime.utcnow)
    description: str
    technician: str
    image_url: Optional[str] = None

class MaintenanceLog(MaintenanceLogBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    
    device: Optional[Device] = Relationship(back_populates="logs")

class MaintenanceLogCreate(MaintenanceLogBase):
    pass

class MaintenanceLogRead(MaintenanceLogBase):
    id: int
