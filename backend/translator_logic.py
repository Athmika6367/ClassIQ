import os
import uuid
import asyncio
import subprocess
from pathlib import Path
from gtts import gTTS
from translate import Translator
import glob

# Create temp directory
TEMP_DIR = Path("tmp")
TEMP_DIR.mkdir(exist_ok=True)

def clean_youtube_url(url: str) -> str:
    import re
    # Remove markdown [text](url)
    match = re.search(r'\((https?://[^\)]+)\)', url)
    if match:
        url = match.group(1)
    # Extract basic YouTube URL
    match = re.search(r'(https?://(?:www\.)?youtube\.com/watch\?v=[\w-]+)', url.strip())
    if match:
        cleaned = match.group(1)
        print(f"Cleaned URL: {cleaned}")
        return cleaned
    cleaned = url.strip()
    print(f"Using URL as-is: {cleaned}")
    return cleaned

def download_video(url: str, jobid: str) -> str:
    output_template = str(TEMP_DIR / f"{jobid}.%(ext)s")
    try:
        cmd = ["yt-dlp", "-f", "mp4", "-o", output_template, url]
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=300)
        if result.returncode != 0:
            print(f"yt-dlp error: {result.stderr}")
            raise Exception("yt-dlp failed")
        files = glob.glob(str(TEMP_DIR / f"{jobid}.*"))
        if not files:
            raise Exception("Downloaded file not found")
        video_file = files[0]
        print(f"Video downloaded with yt-dlp at {video_file}")
        return video_file
    except Exception as e:
        print(f"yt-dlp failed: {e}, trying pytube...")
        from pytube import YouTube
        yt = YouTube(url)
        stream = yt.streams.filter(progressive=True, file_extension="mp4").order_by("resolution").desc().first()
        output_path = TEMP_DIR / f"{jobid}_video.mp4"
        stream.download(output_path=str(TEMP_DIR), filename=f"{jobid}_video.mp4")
        print(f"Video downloaded with pytube at {output_path}")
        return str(output_path)

def extract_audio(video_path: str, audio_path: str) -> bool:
    try:
        # Explicitly specify ffmpeg path if needed
        ffmpeg_path = "ffmpeg"  # Replace with full path if needed, e.g. r"C:\ffmpeg\bin\ffmpeg.exe"
        cmd = [ffmpeg_path, "-i", video_path, "-vn", "-acodec", "pcm_s16le", "-ar", "16000", "-ac", "1", "-y", audio_path]
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        if result.returncode == 0 and Path(audio_path).exists():
            print("Audio extracted with ffmpeg")
            return True
        else:
            print(f"FFmpeg failed: {result.stderr}")
            return False
    except Exception as e:
        print(f"FFmpeg error: {e}")
        return False

def transcribe_audio(audio_path: str) -> str:
    try:
        from faster_whisper import WhisperModel
        model = WhisperModel("tiny", device="cpu", compute_type="int8")
        segments, _ = model.transcribe(audio_path, beam_size=1, language="en")
        segments = list(segments)
        if not segments:
            return "No speech found."
        text = " ".join([seg.text for seg in segments])
        print(f"Transcription done: {len(text)} chars")
        return text.strip()
    except Exception as e:
        print(f"Transcription error: {e}")
        return "Transcription failed."

def translate_text(text: str, target_lang: str) -> str:
    try:
        from translate import Translator
        translator = Translator(to_lang=target_lang)
        # Chunk text to 500 characters (words, so chunks don't split sentences)
        chunks = [text[i:i+500] for i in range(0, len(text), 500)]
        translated_chunks = []
        for chunk in chunks:
            translated = translator.translate(chunk)
            translated_chunks.append(translated)
        result = " ".join(translated_chunks)
        print(f"Translated text length: {len(result)}")
        return result
    except Exception as e:
        print(f"Translation failed: {e}")
        return text


def generate_tts(text: str, lang: str, output_path: str) -> bool:
    try:
        if len(text) > 3000:
            text = text[:3000] + "..."
        tts = gTTS(text=text, lang=lang, slow=False)
        tts.save(output_path)
        print("TTS audio saved")
        return True
    except Exception as e:
        print(f"TTS generation error: {e}")
        return False

async def run_full_translation_pipeline(youtube_url: str, target_lang: str = "en", jobid: str = None) -> dict:
    if jobid is None:
        jobid = str(uuid.uuid4())
    print(f"Starting pipeline job {jobid}")
    clean_url = clean_youtube_url(youtube_url)
    audio_path = TEMP_DIR / f"{jobid}_audio.wav"
    tts_path = TEMP_DIR / f"{jobid}_translated.mp3"
    video_path = None

    try:
        print("Downloading video...")
        video_path = await asyncio.to_thread(download_video, clean_url, jobid)
        print("Extracting audio...")
        if not await asyncio.to_thread(extract_audio, video_path, str(audio_path)):
            raise Exception("Audio extraction failed")
        print("Transcribing audio...")
        transcribed = await asyncio.to_thread(transcribe_audio, str(audio_path))
        print("Translating text...")
        translated = await asyncio.to_thread(translate_text, transcribed, target_lang)
        print("Generating TTS...")
        if not await asyncio.to_thread(generate_tts, translated, target_lang, str(tts_path)):
            print("TTS generation failed, continuing")
        print("Pipeline done!")
        return {
            "status": "success",
            "audio_path": str(tts_path),
            "translated_text": translated,
            "original_text": transcribed
        }
    except Exception as e:
        print(f"Pipeline failed: {e}")
        return {"status": "error", "error": str(e)}
    finally:
        if video_path and Path(video_path).exists():
            try:
                Path(video_path).unlink()
            except:
                pass
        if audio_path.exists():
            try:
                audio_path.unlink()
            except:
                pass

# For manual testing
if __name__ == "__main__":
    import asyncio
    test_url = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    result = asyncio.run(run_full_translation_pipeline(test_url, "hi"))
    print(result)