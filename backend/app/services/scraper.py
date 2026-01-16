"""URL content scraper service."""

import httpx
from bs4 import BeautifulSoup
from typing import Optional
import re


class WebScraper:
    """Service for scraping web content from URLs."""
    
    def __init__(self):
        self.headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.5",
        }
    
    async def fetch_url(self, url: str) -> Optional[str]:
        """Fetch HTML content from URL."""
        async with httpx.AsyncClient(follow_redirects=True, timeout=30.0) as client:
            try:
                response = await client.get(url, headers=self.headers)
                response.raise_for_status()
                return response.text
            except httpx.HTTPError as e:
                print(f"Error fetching URL: {e}")
                return None
    
    def extract_content(self, html: str) -> dict:
        """Extract meaningful content from HTML."""
        soup = BeautifulSoup(html, "lxml")
        
        # Remove script, style, nav, footer elements
        for element in soup(["script", "style", "nav", "footer", "header", "aside", "form"]):
            element.decompose()
        
        # Extract title
        title = ""
        if soup.title:
            title = soup.title.string or ""
        
        # Try to find article title from h1 or og:title
        h1 = soup.find("h1")
        if h1:
            title = h1.get_text(strip=True)
        
        og_title = soup.find("meta", property="og:title")
        if og_title and og_title.get("content"):
            title = og_title["content"]
        
        # Extract meta description
        description = ""
        meta_desc = soup.find("meta", attrs={"name": "description"})
        if meta_desc and meta_desc.get("content"):
            description = meta_desc["content"]
        
        og_desc = soup.find("meta", property="og:description")
        if og_desc and og_desc.get("content"):
            description = og_desc["content"]
        
        # Extract main content
        content = ""
        
        # Try to find article or main content area
        article = soup.find("article") or soup.find("main") or soup.find(class_=re.compile(r"(article|content|post|entry)", re.I))
        
        if article:
            paragraphs = article.find_all("p")
        else:
            paragraphs = soup.find_all("p")
        
        content = "\n\n".join([p.get_text(strip=True) for p in paragraphs if len(p.get_text(strip=True)) > 50])
        
        # Extract headings for structure
        headings = []
        for heading in soup.find_all(["h1", "h2", "h3"]):
            text = heading.get_text(strip=True)
            if text and len(text) > 3:
                headings.append(text)
        
        # Extract blockquotes
        quotes = []
        for quote in soup.find_all("blockquote"):
            text = quote.get_text(strip=True)
            if text:
                quotes.append(text)
        
        # Word count
        word_count = len(content.split())
        
        return {
            "title": title,
            "description": description,
            "content": content,
            "headings": headings[:10],  # Limit headings
            "quotes": quotes[:5],  # Limit quotes
            "word_count": word_count
        }
    
    async def scrape(self, url: str) -> Optional[dict]:
        """Main method to scrape and extract content from URL."""
        html = await self.fetch_url(url)
        if not html:
            return None
        
        extracted = self.extract_content(html)
        extracted["source_url"] = url
        
        return extracted


# Singleton instance
scraper = WebScraper()

