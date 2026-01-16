"""Pydantic models for brand data."""

from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class BrandColors(BaseModel):
    """Brand color palette."""
    primary: str = Field(default="#2563EB", description="Primary brand color")
    secondary: str = Field(default="#1E40AF", description="Secondary brand color")
    accent: str = Field(default="#F59E0B", description="Accent color")
    background: str = Field(default="#FFFFFF", description="Background color")
    text: str = Field(default="#1F2937", description="Primary text color")
    text_light: str = Field(default="#6B7280", description="Secondary text color")


class BrandTypography(BaseModel):
    """Brand typography settings."""
    heading_font: str = Field(default="Montserrat", description="Heading font family")
    heading_weight: str = Field(default="700", description="Heading font weight")
    body_font: str = Field(default="Open Sans", description="Body font family")
    body_weight: str = Field(default="400", description="Body font weight")
    heading_size: str = Field(default="large", description="Heading size preset")
    body_size: str = Field(default="medium", description="Body size preset")


class BrandLogo(BaseModel):
    """Brand logo settings."""
    url: Optional[str] = Field(default=None, description="Logo URL")
    position: str = Field(default="top-left", description="Logo position")
    size: str = Field(default="medium", description="Logo size")


class BrandStyle(BaseModel):
    """Brand style settings."""
    theme: str = Field(default="modern", description="Design theme")
    corner_radius: str = Field(default="rounded", description="Corner radius style")
    shadow_style: str = Field(default="subtle", description="Shadow style")
    default_tone: str = Field(default="professional", description="Default content tone")
    default_slide_count: int = Field(default=7, description="Default number of slides")


class BrandCreate(BaseModel):
    """Schema for creating a new brand."""
    brand_name: str = Field(default="My Brand", description="Brand name")
    colors: BrandColors = Field(default_factory=BrandColors)
    typography: BrandTypography = Field(default_factory=BrandTypography)
    logo: BrandLogo = Field(default_factory=BrandLogo)
    style: BrandStyle = Field(default_factory=BrandStyle)
    imported_from_adobe: bool = Field(default=False)


class BrandUpdate(BaseModel):
    """Schema for updating a brand."""
    brand_name: Optional[str] = None
    colors: Optional[BrandColors] = None
    typography: Optional[BrandTypography] = None
    logo: Optional[BrandLogo] = None
    style: Optional[BrandStyle] = None


class BrandResponse(BaseModel):
    """Schema for brand response."""
    user_id: str
    brand_name: str
    imported_from_adobe: bool
    colors: BrandColors
    typography: BrandTypography
    logo: BrandLogo
    style: BrandStyle
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

