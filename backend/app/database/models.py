"""SQLAlchemy database models."""

from sqlalchemy import Column, String, DateTime, Text, Boolean
from sqlalchemy.sql import func
import json

from app.database.connection import Base


class Brand(Base):
    """Brand model for storing user brand preferences."""
    
    __tablename__ = "brands"
    
    # Primary key - Adobe user ID
    user_id = Column(String(255), primary_key=True, index=True)
    
    # Brand info
    brand_name = Column(String(255), nullable=False, default="My Brand")
    imported_from_adobe = Column(Boolean, default=False)
    
    # JSON fields stored as text
    colors_json = Column(Text, nullable=False)
    typography_json = Column(Text, nullable=False)
    logo_json = Column(Text, nullable=False)
    style_json = Column(Text, nullable=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    
    @property
    def colors(self) -> dict:
        """Parse colors JSON."""
        return json.loads(self.colors_json) if self.colors_json else {}
    
    @colors.setter
    def colors(self, value: dict):
        """Set colors JSON."""
        self.colors_json = json.dumps(value)
    
    @property
    def typography(self) -> dict:
        """Parse typography JSON."""
        return json.loads(self.typography_json) if self.typography_json else {}
    
    @typography.setter
    def typography(self, value: dict):
        """Set typography JSON."""
        self.typography_json = json.dumps(value)
    
    @property
    def logo(self) -> dict:
        """Parse logo JSON."""
        return json.loads(self.logo_json) if self.logo_json else {}
    
    @logo.setter
    def logo(self, value: dict):
        """Set logo JSON."""
        self.logo_json = json.dumps(value)
    
    @property
    def style(self) -> dict:
        """Parse style JSON."""
        return json.loads(self.style_json) if self.style_json else {}
    
    @style.setter
    def style(self, value: dict):
        """Set style JSON."""
        self.style_json = json.dumps(value)
    
    def to_dict(self) -> dict:
        """Convert model to dictionary."""
        return {
            "user_id": self.user_id,
            "brand_name": self.brand_name,
            "imported_from_adobe": self.imported_from_adobe,
            "colors": self.colors,
            "typography": self.typography,
            "logo": self.logo,
            "style": self.style,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }

