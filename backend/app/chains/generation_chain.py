"""LangChain chain for slide generation."""

import json
from typing import Optional, List
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

from app.config import settings
from app.prompts.generation import GENERATION_SYSTEM_PROMPT, GENERATION_USER_PROMPT


class GenerationChain:
    """Chain for generating carousel slides from extracted content."""
    
    def __init__(self):
        self.llm = ChatGoogleGenerativeAI(
            model="gemini-2.5-flash",
            google_api_key=settings.gemini_api_key,
            temperature=0.7,
            convert_system_message_to_human=True
        )
        
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", GENERATION_SYSTEM_PROMPT),
            ("human", GENERATION_USER_PROMPT)
        ])
        
        self.chain = self.prompt | self.llm | StrOutputParser()
    
    async def generate(
        self,
        extracted_content: dict,
        template_type: str = "blog_summary",
        tone: str = "professional",
        slide_count: int = 7,
        content_density: str = "medium"
    ) -> Optional[dict]:
        """Generate carousel slides from extracted content."""
        try:
            # Prepare list strings
            key_points_str = "\n".join([f"- {p}" for p in extracted_content.get("key_points", [])])
            quotes_str = "\n".join([f'"{q}"' for q in extracted_content.get("quotes", [])]) or "No quotes available"
            stats_str = "\n".join([f"- {s}" for s in extracted_content.get("statistics", [])]) or "No statistics available"
            
            # Run the chain
            result = await self.chain.ainvoke({
                "slide_count": slide_count,
                "slide_count_minus_one": slide_count - 1,
                "title": extracted_content.get("title", ""),
                "summary": extracted_content.get("summary", ""),
                "key_points": key_points_str,
                "quotes": quotes_str,
                "statistics": stats_str,
                "call_to_action": extracted_content.get("call_to_action", "Learn more"),
                "tone": tone,
                "template_type": template_type,
                "content_density": content_density.upper()
            })
            
            # Parse JSON response
            cleaned = result.strip()
            if cleaned.startswith("```json"):
                cleaned = cleaned[7:]
            if cleaned.startswith("```"):
                cleaned = cleaned[3:]
            if cleaned.endswith("```"):
                cleaned = cleaned[:-3]
            
            generated = json.loads(cleaned.strip())
            
            # Add metadata
            generated["template_type"] = template_type
            generated["tone"] = tone
            generated["content_density"] = content_density
            generated["source_url"] = extracted_content.get("source_url", "")
            
            return generated
            
        except json.JSONDecodeError as e:
            print(f"JSON parse error: {e}")
            print(f"Raw response: {result}")
            return None
        except Exception as e:
            print(f"Generation error: {e}")
            return None


# Singleton instance
generation_chain = GenerationChain()
