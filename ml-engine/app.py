from flask import Flask, request, jsonify
from flask_cors import CORS
import PyPDF2
import spacy

app = Flask(__name__)
CORS(app)

nlp = spacy.load("en_core_web_sm")

def extract_text_from_pdf(file_stream):
    reader = PyPDF2.PdfReader(file_stream)
    text = ""
    for page in reader.pages:
        text += page.extract_text() or ""
    return text

@app.route('/analyze-resume', methods=['POST'])
def analyze_resume():
    if 'resume' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['resume']
    text = extract_text_from_pdf(file)

    doc = nlp(text)
    tokens = [token.text.lower() for token in doc if token.is_alpha]

    keywords = {
        "data analyst": ["excel", "sql", "python", "statistics"],
        "software developer": ["javascript", "react", "node", "java", "c++"],
        "biologist": ["research", "biology", "lab", "specimen"],
    }

    recommendations = []
    for role, req_skills in keywords.items():
        match_count = len(set(req_skills) & set(tokens))
        if match_count >= 2:
            recommendations.append({"role": role, "match": match_count})

    return jsonify({
        "extracted": text[:500],
        "recommendations": recommendations
    })

if __name__ == '__main__':
    app.run(port=5001)
