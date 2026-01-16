"""Pydantic models for content extraction."""

from pydantic import BaseModel, Field, HttpUrl
from typing import List, Optional
from enum import Enum


class ContentDensity(str, Enum):
    """Content density levels."""
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class ExtractRequest(BaseModel):
    """Request schema for content extraction."""
    url: str = Field(..., description="URL of the article to extract")


class ExtractedContent(BaseModel):
    """Schema for extracted content from URL."""
    title: str = Field(..., description="Article title")
    summary: str = Field(..., description="Brief summary of the article")
    key_points: List[str] = Field(default_factory=list, description="Key takeaways")
    quotes: List[str] = Field(default_factory=list, description="Notable quotes")
    statistics: List[str] = Field(default_factory=list, description="Key statistics")
    call_to_action: str = Field(default="", description="Suggested CTA")
    source_url: str = Field(..., description="Original URL")
    word_count: int = Field(default=0, description="Approximate word count")


class GenerateRequest(BaseModel):
    """Request schema for carousel generation."""
    extracted_content: ExtractedContent = Field(..., description="Extracted content data")
    template_type: str = Field(default="blog_summary", description="Template type")
    tone: str = Field(default="professional", description="Content tone")
    slide_count: int = Field(default=7, ge=3, le=15, description="Number of slides")
    content_density: ContentDensity = Field(default=ContentDensity.MEDIUM, description="Content density level")


class RefineRequest(BaseModel):
    """Request schema for content refinement."""
    slide_id: int = Field(..., description="ID of slide to refine")
    current_content: str = Field(..., description="Current slide content")
    feedback: str = Field(..., description="User feedback for refinement")
    tone: str = Field(default="professional", description="Content tone")
