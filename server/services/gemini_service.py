import os
import json
import google.generativeai as genai
from dotenv import load_dotenv
from google.api_core.exceptions import ResourceExhausted

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def get_ai_suggestion(analysis):

    prompt = f"""
You are an AI cybersecurity assistant.

Return ONLY valid JSON.

Do not use markdown.
Do not use triple backticks.
Do not explain anything outside the JSON.

Password:
{analysis["password"]}

Analysis:

Strength: {analysis["strength"]}
Score: {analysis["score"]}
Entropy: {analysis["entropy"]}
Crack Time: {analysis["crack_time"]}

Weaknesses:
{analysis["feedback"]}

Return exactly this JSON format:

{{
  "strength": "",
  "summary": "",
  "problems": [],
  "recommendations": [],
  "better_passwords": [],
  "security_tip": ""
}}

Generate 5 stronger versions of the user's password.

They must:
- Keep the user's original style.
- Add uppercase letters.
- Add lowercase letters.
- Add numbers.
- Add special characters.
- Be at least 12 characters.

Return ONLY JSON.
"""

    try:

        response = model.generate_content(prompt)

        text = response.text.strip()

        # Remove markdown if Gemini adds it
        text = text.replace("```json", "")
        text = text.replace("```", "")
        text = text.strip()

        return json.loads(text)

    except ResourceExhausted:

        return {
            "strength": analysis["strength"],
            "summary": "Gemini API quota exceeded. Using local suggestions.",
            "problems": analysis["feedback"],
            "recommendations": [
                "Use at least 12 characters.",
                "Add uppercase letters.",
                "Add lowercase letters.",
                "Add numbers.",
                "Add special characters."
            ],
            "better_passwords": [
                "Secure@Pass123!",
                "Strong#Key2026",
                "Cyber$Shield99",
                "SafePass!2025",
                "MySecure@Key88"
            ],
            "security_tip": "Please try again later when your Gemini quota resets."
        }

    except json.JSONDecodeError:

        return {
            "strength": analysis["strength"],
            "summary": "Gemini returned an invalid response.",
            "problems": analysis["feedback"],
            "recommendations": [
                "Improve password complexity."
            ],
            "better_passwords": [],
            "security_tip": "Try generating AI suggestions again."
        }

    except Exception as e:

        print("Gemini Error:", e)

        return {
            "strength": analysis["strength"],
            "summary": "Unable to generate AI suggestions.",
            "problems": analysis["feedback"],
            "recommendations": [],
            "better_passwords": [],
            "security_tip": "Please try again later."
        }