import os
import google.generativeai as genai
from elevenlabs.client import ElevenLabs
from dotenv import load_dotenv

load_dotenv()

def test_system():
    print("--- Starting Reminisce.AI API Test ---")
    
    # 1. Test Gemini (The Brain)
    try:
        genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))
        
        # This part helps us find which model name your key supports
        print("Checking available models...")
        available_models = [m.name for m in genai.list_models() if 'generateContent' in m.supported_generation_methods]
        print(f"Your API key supports: {available_models}")
        
        # Use the first one available, or default to 'models/gemini-1.5-flash'
        model_name = available_models[0] if available_models else 'models/gemini-1.5-flash'
        model = genai.GenerativeModel(model_name)
        
        response = model.generate_content("Say 'Gemini is Ready'")
        print(f"✅ Gemini Success! Response: {response.text.strip()}")
    except Exception as e:
        print(f"❌ Gemini Failed: {e}")

    # 2. Test ElevenLabs (The Voice)
    try:
        client = ElevenLabs(api_key=os.getenv("ELEVENLABS_API_KEY"))
        
        # Using the NEWEST syntax: client.text_to_speech.convert
        # This bypasses the 'attribute error'
        audio_generator = client.text_to_speech.convert(
            voice_id="21m00Tcm4TbcDq8KwRMZ", # Rachel (Default)
            text="The voice system is active.",
            model_id="eleven_multilingual_v2"
        )
        
        print("✅ ElevenLabs Success! Audio stream received.")
    except Exception as e:
        print(f"❌ ElevenLabs Failed: {e}")

if __name__ == "__main__":
    test_system()