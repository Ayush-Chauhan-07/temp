"""Brand service for database operations."""

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import Optional
import json

from app.database.models import Brand as BrandModel
from app.models.brand import BrandCreate, BrandUpdate, BrandResponse


class BrandService:
    """Service for brand CRUD operations."""
    
    async def get_brand(self, db: AsyncSession, user_id: str) -> Optional[dict]:
        """Get brand by user ID."""
        result = await db.execute(
            select(BrandModel).where(BrandModel.user_id == user_id)
        )
        brand = result.scalar_one_or_none()
        
        if brand:
            return brand.to_dict()
        return None
    
    async def create_brand(self, db: AsyncSession, user_id: str, brand_data: BrandCreate) -> dict:
        """Create a new brand."""
        brand = BrandModel(
            user_id=user_id,
            brand_name=brand_data.brand_name,
            imported_from_adobe=brand_data.imported_from_adobe,
            colors_json=brand_data.colors.model_dump_json(),
            typography_json=brand_data.typography.model_dump_json(),
            logo_json=brand_data.logo.model_dump_json(),
            style_json=brand_data.style.model_dump_json()
        )
        
        db.add(brand)
        await db.commit()
        await db.refresh(brand)
        
        return brand.to_dict()
    
    async def update_brand(self, db: AsyncSession, user_id: str, brand_data: BrandUpdate) -> Optional[dict]:
        """Update an existing brand."""
        result = await db.execute(
            select(BrandModel).where(BrandModel.user_id == user_id)
        )
        brand = result.scalar_one_or_none()
        
        if not brand:
            return None
        
        if brand_data.brand_name is not None:
            brand.brand_name = brand_data.brand_name
        
        if brand_data.colors is not None:
            brand.colors_json = brand_data.colors.model_dump_json()
        
        if brand_data.typography is not None:
            brand.typography_json = brand_data.typography.model_dump_json()
        
        if brand_data.logo is not None:
            brand.logo_json = brand_data.logo.model_dump_json()
        
        if brand_data.style is not None:
            brand.style_json = brand_data.style.model_dump_json()
        
        await db.commit()
        await db.refresh(brand)
        
        return brand.to_dict()
    
    async def update_logo(self, db: AsyncSession, user_id: str, logo_url: str) -> Optional[dict]:
        """Update brand logo URL."""
        result = await db.execute(
            select(BrandModel).where(BrandModel.user_id == user_id)
        )
        brand = result.scalar_one_or_none()
        
        if not brand:
            return None
        
        logo_data = brand.logo
        logo_data["url"] = logo_url
        brand.logo_json = json.dumps(logo_data)
        
        await db.commit()
        await db.refresh(brand)
        
        return brand.to_dict()
    
    async def delete_brand(self, db: AsyncSession, user_id: str) -> bool:
        """Delete a brand."""
        result = await db.execute(
            select(BrandModel).where(BrandModel.user_id == user_id)
        )
        brand = result.scalar_one_or_none()
        
        if not brand:
            return False
        
        await db.delete(brand)
        await db.commit()
        
        return True


# Singleton instance
brand_service = BrandService()

