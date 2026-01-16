"""Content refinement API routes."""

from fastapi import APIRouter, HTTPException, Depends
import json

from app.services.content_service import content_service
from app.middleware.auth import get_user_id
from app.models.content import RefineRequest
from app.models.slides import RefinedSlide


router = APIRouter()


@router.post("", response_model=dict)
async def refine_slide(
    request: RefineRequest,
    user_id: str = Depends(get_user_id)
):
    """Refine a slide based on user feedback."""
    try:
        refined = await content_service.refine_slide(
            current_content=request.current_content,
            feedback=request.feedback,
            tone=request.tone
        )
        
        if not refined:
            raise HTTPException(
                status_code=500,
                detail="Failed to refine content. Please try again."
            )
        
        return {
            "success": True,
            "refined": refined
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"An error occurred while refining content: {str(e)}"
        )

