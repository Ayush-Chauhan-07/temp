"""Content extraction API routes."""

from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, HttpUrl

from app.services.content_service import content_service
from app.middleware.auth import get_user_id
from app.models.content import ExtractRequest, ExtractedContent


router = APIRouter()


@router.post("", response_model=dict)
async def extract_content(
    request: ExtractRequest,
    user_id: str = Depends(get_user_id)
):
    """Extract content from a URL."""
    try:
        extracted = await content_service.extract_from_url(request.url)
        
        if not extracted:
            raise HTTPException(
                status_code=400,
                detail="Failed to extract content from URL. Please check the URL and try again."
            )
        
        if "error" in extracted:
            raise HTTPException(
                status_code=400,
                detail=extracted["error"]
            )
        
        return {
            "success": True,
            "extracted_content": extracted
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"An error occurred while extracting content: {str(e)}"
        )

