"""Content service orchestrating scraping and LLM operations."""

from typing import Optional

from app.services.scraper import scraper
from app.chains.extraction_chain import extraction_chain
from app.chains.generation_chain import generation_chain
from app.chains.refinement_chain import refinement_chain


class ContentService:
    """Service for content extraction, generation, and refinement."""
    
    async def extract_from_url(self, url: str) -> Optional[dict]:
        """Extract structured content from a URL."""
        # Step 1: Scrape the URL
        scraped_content = await scraper.scrape(url)
        
        if not scraped_content:
            return None
        
        if not scraped_content.get("content"):
            return {
                "error": "Could not extract meaningful content from the URL",
                "source_url": url
            }
        
        # Step 2: Use LLM to extract structured content
        extracted = await extraction_chain.extract(scraped_content)
        
        if not extracted:
            # Return basic scraped content if LLM fails
            return {
                "title": scraped_content.get("title", "Untitled"),
                "summary": scraped_content.get("description", ""),
                "key_points": scraped_content.get("headings", [])[:5],
                "quotes": scraped_content.get("quotes", []),
                "statistics": [],
                "call_to_action": "Learn more",
                "source_url": url,
                "word_count": scraped_content.get("word_count", 0)
            }
        
        return extracted
    
    async def generate_carousel(
        self,
        extracted_content: dict,
        template_type: str = "blog_summary",
        tone: str = "professional",
        slide_count: int = 7,
        content_density: str = "medium"
    ) -> Optional[dict]:
        """Generate carousel slides from extracted content."""
        return await generation_chain.generate(
            extracted_content=extracted_content,
            template_type=template_type,
            tone=tone,
            slide_count=slide_count,
            content_density=content_density
        )
    
    async def refine_slide(
        self,
        current_content: str,
        feedback: str,
        tone: str = "professional"
    ) -> Optional[dict]:
        """Refine a slide based on user feedback."""
        return await refinement_chain.refine(
            current_content=current_content,
            feedback=feedback,
            tone=tone
        )


# Singleton instance
content_service = ContentService()
