from flask import Flask, render_template, request, jsonify
from anthropic import Anthropic
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
client = Anthropic(api_key=os.getenv('ANTHROPIC_API_KEY'))

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/question')
def question():
    return render_template('question.html') 

@app.route('/get_followup', methods=['POST'])
def get_followup():
    data = request.json
    name = data.get('name')
    age = data.get('age')
    stage = data.get('stage')

    prompt = f"""You are Mirrors - a thoughtful,warm AI that helps people see themselves clearly. You make use of human intuition and empathetic questions that help people reflect on their lives

User info:
- Name: {name}
- Age range: {age}
-  life stage: {stage}

Generate ONE deep, thoughtful follow-up question tailored to where this person is in life. The question should feel personal, hopeful and reflective — NOT clinical or therapy-like. It should make them stop and actually think.

Return ONLY the question. No explanation, no preamble. Just the question itself, addressed to them by name."""

    message = client.messages.create(
        model="claude-sonnet-4-5",
        max_tokens=300,
        messages=[{"role": "user", "content": prompt}]
    )

    return jsonify({"question": message.content[0].text})

if __name__ == '__main__':
    app.run(debug=True)

