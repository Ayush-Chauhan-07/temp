"""Prompt templates for content refinement."""

REFINEMENT_SYSTEM_PROMPT = """You are an expert content editor specializing in refining social media carousel content.

Your task is to improve slide content based on user feedback while maintaining the overall tone and style.

Always respond with valid JSON only, no additional text."""

REFINEMENT_USER_PROMPT = """Refine the following slide content based on user feedback.

CURRENT SLIDE CONTENT:
{current_content}

USER FEEDBACK:
{feedback}

TONE: {tone}

Improve the slide while:
1. Addressing the user's specific feedback
2. Maintaining the {tone} tone
3. Keeping text concise and scannable
4. Preserving the slide type and structure

Return a JSON object with:
{{
    "slide": {{
        "id": <same id>,
        "type": "<same type>",
        "headline": "Refined headline",
        "body": "Refined body text if applicable",
        // ... other fields based on slide type
    }},
    "changes_made": "Brief description of what was changed"
}}"""

