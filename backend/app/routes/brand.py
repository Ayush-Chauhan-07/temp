"""Brand API routes."""

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession
import os
import uuid
import aiofiles

from app.database.connection import get_db
from app.middleware.auth import get_user_id
from app.services.brand_service import brand_service
from app.models.brand import BrandCreate, BrandUpdate, BrandResponse
from app.config import settings


router = APIRouter()


@router.get("", response_model=dict)
async def get_brand(
    user_id: str = Depends(get_user_id),
    db: AsyncSession = Depends(get_db)
):
    """Get user's brand. Returns null if brand doesn't exist (new user)."""
    brand = await brand_service.get_brand(db, user_id)
    
    if not brand:
        return {"brand": None, "is_new_user": True}
    
    return {"brand": brand, "is_new_user": False}


@router.post("", response_model=dict)
async def create_brand(
    brand_data: BrandCreate,
    user_id: str = Depends(get_user_id),
    db: AsyncSession = Depends(get_db)
):
    """Create a new brand (onboarding)."""
    # Check if brand already exists
    existing = await brand_service.get_brand(db, user_id)
    if existing:
        raise HTTPException(
            status_code=400,
            detail="Brand already exists. Use PUT to update."
        )
    
    brand = await brand_service.create_brand(db, user_id, brand_data)
    return {"brand": brand, "message": "Brand created successfully"}


@router.put("", response_model=dict)
async def update_brand(
    brand_data: BrandUpdate,
    user_id: str = Depends(get_user_id),
    db: AsyncSession = Depends(get_db)
):
    """Update existing brand settings."""
    brand = await brand_service.update_brand(db, user_id, brand_data)
    
    if not brand:
        raise HTTPException(
            status_code=404,
            detail="Brand not found"
        )
    
    return {"brand": brand, "message": "Brand updated successfully"}


@router.post("/logo", response_model=dict)
async def upload_logo(
    file: UploadFile = File(...),
    user_id: str = Depends(get_user_id),
    db: AsyncSession = Depends(get_db)
):
    """Upload brand logo."""
    # Validate file type
    allowed_types = ["image/png", "image/jpeg", "image/jpg", "image/svg+xml", "image/webp"]
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type. Allowed: {', '.join(allowed_types)}"
        )
    
    # Check file size
    contents = await file.read()
    if len(contents) > settings.max_upload_size:
        raise HTTPException(
            status_code=400,
            detail=f"File too large. Maximum size: {settings.max_upload_size // 1024 // 1024}MB"
        )
    
    # Generate unique filename
    ext = file.filename.split(".")[-1] if file.filename else "png"
    filename = f"{user_id}_{uuid.uuid4().hex[:8]}.{ext}"
    filepath = os.path.join(settings.upload_dir, "logos", filename)
    
    # Save file
    async with aiofiles.open(filepath, "wb") as f:
        await f.write(contents)
    
    # Update brand with logo URL
    logo_url = f"/uploads/logos/{filename}"
    brand = await brand_service.update_logo(db, user_id, logo_url)
    
    if not brand:
        # Create brand if doesn't exist yet
        raise HTTPException(
            status_code=404,
            detail="Brand not found. Create brand first."
        )
    
    return {
        "logo_url": logo_url,
        "brand": brand,
        "message": "Logo uploaded successfully"
    }


@router.post("/import", response_model=dict)
async def import_from_adobe(
    brand_data: BrandCreate,
    user_id: str = Depends(get_user_id),
    db: AsyncSession = Depends(get_db)
):
    """Import brand from Adobe Brand Kit."""
    # Check if brand already exists
    existing = await brand_service.get_brand(db, user_id)
    
    # Mark as imported from Adobe
    brand_data.imported_from_adobe = True
    
    if existing:
        # Update existing brand with imported data
        update_data = BrandUpdate(
            brand_name=brand_data.brand_name,
            colors=brand_data.colors,
            typography=brand_data.typography,
            logo=brand_data.logo,
            style=brand_data.style
        )
        brand = await brand_service.update_brand(db, user_id, update_data)
    else:
        # Create new brand
        brand = await brand_service.create_brand(db, user_id, brand_data)
    
    return {
        "brand": brand,
        "message": "Brand imported from Adobe Brand Kit successfully"
    }


@router.delete("", response_model=dict)
async def delete_brand(
    user_id: str = Depends(get_user_id),
    db: AsyncSession = Depends(get_db)
):
    """Delete user's brand."""
    deleted = await brand_service.delete_brand(db, user_id)
    
    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Brand not found"
        )
    
    return {"message": "Brand deleted successfully"}

