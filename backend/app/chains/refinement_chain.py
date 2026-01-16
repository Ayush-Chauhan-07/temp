"""LangChain chain for content refinement."""

import json
from typing import Optional
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

from app.config import settings
from app.prompts.refinement import REFINEMENT_SYSTEM_PROMPT, REFINEMENT_USER_PROMPT


class RefinementChain:
    """Chain for refining slide content based on user feedback."""
    
    def __init__(self):
        self.llm = ChatGoogleGenerativeAI(
            model="gemini-2.5-flash",
            google_api_key=settings.gemini_api_key,
            temperature=0.5,
            convert_system_message_to_human=True
        )
        
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", REFINEMENT_SYSTEM_PROMPT),
            ("human", REFINEMENT_USER_PROMPT)
        ])
        
        self.chain = self.prompt | self.llm | StrOutputParser()
    
    async def refine(
        self,
        current_content: str,
        feedback: str,
        tone: str = "professional"
    ) -> Optional[dict]:
        """Refine slide content based on user feedback."""
        try:
            # Run the chain
            result = await self.chain.ainvoke({
                "current_content": current_content,
                "feedback": feedback,
                "tone": tone
            })
            
            # Parse JSON response
            cleaned = result.strip()
            if cleaned.startswith("```json"):
                cleaned = cleaned[7:]
            if cleaned.startswith("```"):
                cleaned = cleaned[3:]
            if cleaned.endswith("```"):
                cleaned = cleaned[:-3]
            
            refined = json.loads(cleaned.strip())
            
            return refined
            
        except json.JSONDecodeError as e:
            print(f"JSON parse error: {e}")
            print(f"Raw response: {result}")
            return None
        except Exception as e:
            print(f"Refinement error: {e}")
            return None


# Singleton instance
refinement_chain = RefinementChain()

