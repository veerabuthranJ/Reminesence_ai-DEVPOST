import os
import shutil
import whisper
import google.generativeai as genai
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv

load_dotenv()

from tts_service import clone_voice, generate_speech
from memory_bank import create_system_prompt

# AI Models
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))
# Using Gemini 2.0-flash for ultra-low 75ms latency
gemini_model = genai.GenerativeModel('models/gemini-2.0-flash')
stt_model = whisper.load_model("base") 

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

if not os.path.exists("static"):
    os.makedirs("static")
app.mount("/static", StaticFiles(directory="static"), name="static")

patient_store = {"voice_id": None, "system_prompt": ""}

@app.post("/setup")
async def setup_patient(voice: UploadFile = File(...), bio: str = Form(...), tone: str = Form(...)):
    temp_path = f"temp_{voice.filename}"
    try:
        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(voice.file, buffer)

        # 1. Clone voice
        vid = clone_voice(temp_path)
        patient_store["voice_id"] = vid
        
        # 2. Prepare Memory Bank
        patient_store["system_prompt"] = create_system_prompt(bio, tone)
        
        os.remove(temp_path)
        # 3. SUCCESS: Explicitly returning the ID React is waiting for
        return {"status": "success", "voice_id": vid}
    
    except Exception as e:
        if os.path.exists(temp_path): os.remove(temp_path)
        print(f"Setup Error: {e}")
        return {"status": "error", "message": str(e)}

@app.post("/chat")
async def chat_with_patient(audio: UploadFile = File(...)):
    # ... (Keep your Whisper transcription and Gemini logic here)
    pass