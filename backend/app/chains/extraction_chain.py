"""LangChain chain for content extraction."""

import json
from typing import Optional
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

from app.config import settings
from app.prompts.extraction import EXTRACTION_SYSTEM_PROMPT, EXTRACTION_USER_PROMPT


class ExtractionChain:
    """Chain for extracting structured content from scraped articles."""
    
    def __init__(self):
        self.llm = ChatGoogleGenerativeAI(
            model="gemini-2.5-flash",
            google_api_key=settings.gemini_api_key,
            temperature=0.3,
            convert_system_message_to_human=True
        )
        
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", EXTRACTION_SYSTEM_PROMPT),
            ("human", EXTRACTION_USER_PROMPT)
        ])
        
        self.chain = self.prompt | self.llm | StrOutputParser()
    
    async def extract(self, scraped_content: dict) -> Optional[dict]:
        """Extract structured content from scraped data."""
        try:
            # Prepare headings as string
            headings_str = "\n".join([f"- {h}" for h in scraped_content.get("headings", [])])
            
            # Run the chain
            result = await self.chain.ainvoke({
                "title": scraped_content.get("title", ""),
                "description": scraped_content.get("description", ""),
                "content": scraped_content.get("content", "")[:8000],  # Limit content length
                "headings": headings_str or "No headings found"
            })
            
            # Parse JSON response
            # Clean up the response if it has markdown code blocks
            cleaned = result.strip()
            if cleaned.startswith("```json"):
                cleaned = cleaned[7:]
            if cleaned.startswith("```"):
                cleaned = cleaned[3:]
            if cleaned.endswith("```"):
                cleaned = cleaned[:-3]
            
            extracted = json.loads(cleaned.strip())
            
            # Add source URL and word count from scraped content
            extracted["source_url"] = scraped_content.get("source_url", "")
            extracted["word_count"] = scraped_content.get("word_count", 0)
            
            # Merge existing quotes if LLM didn't find any
            if not extracted.get("quotes") and scraped_content.get("quotes"):
                extracted["quotes"] = scraped_content["quotes"]
            
            return extracted
            
        except json.JSONDecodeError as e:
            print(f"JSON parse error: {e}")
            print(f"Raw response: {result}")
            return None
        except Exception as e:
            print(f"Extraction error: {e}")
            return None


# Singleton instance
extraction_chain = ExtractionChain()

