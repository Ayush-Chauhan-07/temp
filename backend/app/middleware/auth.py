"""Authentication middleware for Adobe user validation."""

from fastapi import Header, HTTPException, Depends
from typing import Optional


async def get_user_id(x_adobe_user_id: Optional[str] = Header(None, alias="X-Adobe-User-Id")) -> str:
    """
    Extract and validate Adobe user ID from request headers.
    
    In production, this would validate the token with Adobe's auth service.
    For development, we accept any non-empty user ID.
    """
    if not x_adobe_user_id:
        raise HTTPException(
            status_code=401,
            detail="Missing X-Adobe-User-Id header"
        )
    
    # Basic validation - in production, validate with Adobe auth
    if len(x_adobe_user_id) < 3:
        raise HTTPException(
            status_code=401,
            detail="Invalid user ID format"
        )
    
    return x_adobe_user_id


async def get_optional_user_id(
    x_adobe_user_id: Optional[str] = Header(None, alias="X-Adobe-User-Id")
) -> Optional[str]:
    """Get optional user ID (for endpoints that work with or without auth)."""
    return x_adobe_user_id if x_adobe_user_id and len(x_adobe_user_id) >= 3 else None

