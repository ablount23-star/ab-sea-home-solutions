from datetime import datetime
import uuid
from sqlalchemy import Column, String, DateTime, ForeignKey, Enum, JSON, Numeric, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship

Base = declarative_base()

class Business(Base):
    __tablename__ = "businesses"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(255), nullable=False)
    timezone = Column(String(50), default="UTC")
    settings = Column(JSON, default={})
    created_at = Column(DateTime, default=datetime.utcnow)

    agents = relationship("Agent", back_populates="business")
    customers = relationship("Customer", back_populates="business")

class Agent(Base):
    __tablename__ = "agents"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    business_id = Column(UUID(as_uuid=True), ForeignKey("businesses.id"))
    type = Column(Enum("CEO", "Marketing", "Sales", "CS", "Ops", "Reputation", "Finance", name="agent_type"))
    status = Column(Enum("Idle", "Busy", "Alert", name="agent_status"), default="Idle")
    configuration = Column(JSON, default={})
    created_at = Column(DateTime, default=datetime.utcnow)

    business = relationship("Business", back_populates="agents")

class Customer(Base):
    __tablename__ = "customers"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    business_id = Column(UUID(as_uuid=True), ForeignKey("businesses.id"))
    name = Column(String(255), nullable=False)
    phone = Column(String(20))
    email = Column(String(255))
    address = Column(JSON, default={})
    created_at = Column(DateTime, default=datetime.utcnow)

    business = relationship("Business", back_populates="customers")
    leads = relationship("Lead", back_populates="customer")
    jobs = relationship("Job", back_populates="customer")

class Lead(Base):
    __tablename__ = "leads"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    customer_id = Column(UUID(as_uuid=True), ForeignKey("customers.id"))
    source = Column(String(100))
    status = Column(Enum("New", "Qualified", "Unqualified", "Booked", name="lead_status"), default="New")
    ai_summary = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    customer = relationship("Customer", back_populates="leads")

class Job(Base):
    __tablename__ = "jobs"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    customer_id = Column(UUID(as_uuid=True), ForeignKey("customers.id"))
    agent_id = Column(UUID(as_uuid=True), ForeignKey("agents.id"), nullable=True)
    scheduled_at = Column(DateTime)
    status = Column(Enum("Scheduled", "InProgress", "Completed", "Cancelled", name="job_status"), default="Scheduled")
    service_type = Column(String(100))
    price_estimate = Column(Numeric(10, 2))
    created_at = Column(DateTime, default=datetime.utcnow)

    customer = relationship("Customer", back_populates="jobs")

class Interaction(Base):
    __tablename__ = "interactions"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    customer_id = Column(UUID(as_uuid=True), ForeignKey("customers.id"))
    agent_id = Column(UUID(as_uuid=True), ForeignKey("agents.id"), nullable=True)
    channel = Column(Enum("SMS", "Voice", "Email", name="channel_type"))
    direction = Column(Enum("Inbound", "Outbound", name="direction_type"))
    content = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)
