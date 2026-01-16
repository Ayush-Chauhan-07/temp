"""Pydantic models for slides and carousel."""

from pydantic import BaseModel, Field
from typing import List, Optional
from enum import Enum


class SlideType(str, Enum):
    """Enumeration of slide types."""
    TITLE = "title"
    CONTENT = "content"
    QUOTE = "quote"
    STATS = "stats"
    LIST = "list"
    CTA = "cta"


class Slide(BaseModel):
    """Schema for a single slide."""
    id: int = Field(..., description="Slide ID")
    type: SlideType = Field(..., description="Slide type")
    headline: str = Field(..., description="Slide headline")
    body: Optional[str] = Field(default=None, description="Slide body text")
    subheadline: Optional[str] = Field(default=None, description="Subheadline text")
    items: Optional[List[str]] = Field(default=None, description="List items for list slides")
    stat_value: Optional[str] = Field(default=None, description="Statistic value")
    stat_label: Optional[str] = Field(default=None, description="Statistic label")
    quote_attribution: Optional[str] = Field(default=None, description="Quote attribution")
    icon: Optional[str] = Field(default=None, description="Icon name")
    cta_text: Optional[str] = Field(default=None, description="CTA button text")
    cta_url: Optional[str] = Field(default=None, description="CTA URL")


class CarouselResponse(BaseModel):
    """Schema for carousel generation response."""
    slides: List[Slide] = Field(..., description="Generated slides")
    template_type: str = Field(..., description="Template type used")
    tone: str = Field(..., description="Tone used")
    source_url: str = Field(..., description="Original article URL")


class RefinedSlide(BaseModel):
    """Schema for refined slide response."""
    slide: Slide = Field(..., description="Refined slide")
    changes_made: str = Field(..., description="Description of changes")

