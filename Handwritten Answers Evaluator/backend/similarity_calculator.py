import sys
import json
import re
from difflib import SequenceMatcher
from sentence_transformers import SentenceTransformer, util

def preprocess_text(text):
    if not text:
        return ""
    text = text.lower()
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def calculate_similarity(extracted_text, reference_text):
    try:
        extracted_clean = preprocess_text(extracted_text)
        reference_clean = preprocess_text(reference_text)
        
        # 1. Semantic Similarity
        # all-MiniLM-L6-v2 provides better general-purpose embeddings than paraphrase
        model = SentenceTransformer('all-MiniLM-L6-v2')
        ocr_embedding = model.encode(extracted_clean, convert_to_tensor=True)
        reference_embedding = model.encode(reference_clean, convert_to_tensor=True)
        semantic_score = util.pytorch_cos_sim(ocr_embedding, reference_embedding).item()
        semantic_score = max(0.0, semantic_score) # Ensure no negative scores
        
        # 2. Lexical / String Similarity
        # Helps capture exact keyword matches which are important for grading
        string_score = SequenceMatcher(None, extracted_clean, reference_clean).ratio()
        
        # 3. Combined Score
        # Weigh semantic meaning higher, but factor in lexical matches
        similarity_score = (0.75 * semantic_score) + (0.25 * string_score)
        
        max_marks = 10  
        allocated_marks = similarity_score * max_marks

        return similarity_score, allocated_marks

    except Exception as e:
        print(f"Error during similarity calculation: {str(e)}", file=sys.stderr)
        return None, 0

if __name__ == '__main__':
    if len(sys.argv) != 3:
        print("Usage: python similarity_calculator.py <extracted_text> <reference_text>")
        sys.exit(1)

    extracted_text = sys.argv[1]
    reference_text = sys.argv[2]

    similarity_score, allocated_marks = calculate_similarity(extracted_text, reference_text)

    if similarity_score is not None:
        result = {
            'similarityScore': round(similarity_score, 4),
            'allocatedMarks': round(allocated_marks, 2)
        }
        print(json.dumps(result, indent=4))
    else:
        print(json.dumps({'error': 'Failed to calculate similarity'}, indent=4))
