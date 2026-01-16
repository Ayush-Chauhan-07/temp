"""Carousel generation API routes."""

from fastapi import APIRouter, HTTPException, Depends

from app.services.content_service import content_service
from app.middleware.auth import get_user_id
from app.models.content import GenerateRequest
from app.models.slides import CarouselResponse


router = APIRouter()


@router.post("", response_model=dict)
async def generate_carousel(
    request: GenerateRequest,
    user_id: str = Depends(get_user_id)
):
    """Generate carousel slides from extracted content."""
    try:
        carousel = await content_service.generate_carousel(
            extracted_content=request.extracted_content.model_dump(),
            template_type=request.template_type,
            tone=request.tone,
            slide_count=request.slide_count,
            content_density=request.content_density.value
        )
        
        if not carousel:
            raise HTTPException(
                status_code=500,
                detail="Failed to generate carousel. Please try again."
            )
        
        return {
            "success": True,
            "carousel": carousel
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"An error occurred while generating carousel: {str(e)}"
        )
