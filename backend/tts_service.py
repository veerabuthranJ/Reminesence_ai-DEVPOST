import os
from elevenlabs.client import ElevenLabs
# Do NOT import clone, generate, or save directly anymore

# Initialize the client
# It will read the ELEVENLABS_API_KEY from your .env automatically if set correctly
client = ElevenLabs(api_key=os.getenv("ELEVENLABS_API_KEY"))

def clone_voice(file_path):
    """Clones a voice using the modern client.voices.add method."""
    with open(file_path, "rb") as f:
        # The clone function is now under client.voices.add
        voice = client.voices.add(
            name="LovedOneVoice",
            description="Cognitive Anchor for Reminisce.AI",
            files=[f]
        )
    return voice.voice_id

def generate_speech(text, voice_id):
    """Generates audio using the client.generate method."""
    # client.generate returns an iterator of audio chunks
    audio_iterator = client.generate(
        text=text,
        voice=voice_id,
        model="eleven_multilingual_v2"
    )
    # Convert the iterator to bytes
    return b"".join(audio_iterator)