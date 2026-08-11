from flask import Flask, jsonify, send_from_directory
from pathlib import Path
import os

app = Flask(__name__, static_folder='.', static_url_path='')

@app.route('/')
def index():
    return send_from_directory('.', 'bus_wala.html')

@app.route('/favicon.ico')
def favicon():
    return '', 204

@app.route('/api/audio-files')
def get_audio_files():
    audio_dir = Path(__file__).resolve().parent / 'audio'
    extensions = {'.mp3', '.wav', '.m4a', '.ogg', '.flac'}
    
    try:
        files = sorted([
            f.name 
            for f in audio_dir.iterdir() 
            if f.is_file() and f.suffix.lower() in extensions
        ])
        return jsonify([{'name': name} for name in files])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/audio/<path:filename>')
def serve_audio(filename):
    return send_from_directory('audio', filename)

@app.route('/<path:filename>')
def serve_file(filename):
    return send_from_directory('.', filename)

if __name__ == '__main__':
    print("🎵 Bus Wala Music Player")
    print("Visit: http://localhost:5000")
    app.run(debug=False, port=5000)
