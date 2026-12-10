

import os
import aisuite as ai
from dotenv import load_dotenv

# Load API key from .env
load_dotenv()

# Check whether API key exists
api_key = os.getenv("OPENAI_API_KEY")

if not api_key:
    raise ValueError("OpenAI API key not found!")

print("API key loaded successfully!")

# Initialise AI client
client = ai.Client()

# Send a test request
response = client.chat.completions.create(
    model="openai:gpt-4.1",
    messages=[
        {
            "role": "user",
            "content": "Explain what SQL is in one sentence."
        }
    ],
    temperature=0
)

# Display AI response
print("\nAI RESPONSE:")
print(response.choices[0].message.content)


