from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import os
import traceback

app = Flask(__name__)
CORS(app)

# Load the models
# The models are expected to be at D:\Kavach\scam_model.pkl and D:\Kavach\vectorizer.pkl
MODEL_PATH = r"D:\Kavach\scam_model.pkl"
VECTORIZER_PATH = r"D:\Kavach\vectorizer.pkl"

model = None
vectorizer = None

def load_models():
    global model, vectorizer
    try:
        if os.path.exists(MODEL_PATH) and os.path.exists(VECTORIZER_PATH):
            with open(MODEL_PATH, 'rb') as f:
                model = pickle.load(f)
            with open(VECTORIZER_PATH, 'rb') as f:
                vectorizer = pickle.load(f)
            print("Models loaded successfully!")
        else:
            print(f"Warning: Models not found at {MODEL_PATH} or {VECTORIZER_PATH}")
    except Exception as e:
        print(f"Error loading models: {str(e)}")

# Load models on startup
load_models()

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "ok",
        "model_loaded": model is not None,
        "vectorizer_loaded": vectorizer is not None
    })

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        if not data or 'text' not in data:
            return jsonify({"success": False, "error": "No text provided"}), 400
            
        text = data['text']
        
        # Try to load models if they aren't loaded yet
        if model is None or vectorizer is None:
            load_models()
            
        # Check again after trying to load
        current_model = model
        current_vectorizer = vectorizer
        
        if current_model is None or current_vectorizer is None:
            return jsonify({
                "success": False, 
                "error": f"ML models could not be loaded. Please ensure {MODEL_PATH} and {VECTORIZER_PATH} exist and are valid .pkl files."
            }), 503

        # Preprocess text using vectorizer
        text_vectorized = current_vectorizer.transform([text])
        
        # Predict probability
        try:
            probabilities = current_model.predict_proba(text_vectorized)
            scam_probability = float(probabilities[0][1])
            prediction_class = int(current_model.predict(text_vectorized)[0])
        except (AttributeError, IndexError):
            # Fallback if predict_proba is not available
            prediction_class = int(current_model.predict(text_vectorized)[0])
            scam_probability = float(prediction_class)

            
        return jsonify({
            "success": True,
            "data": {
                "text": text,
                "is_scam": prediction_class == 1,
                "scam_probability": scam_probability,
                # Convert to our 0-100 risk score format
                "risk_score": round(scam_probability * 100)
            }
        })
        
    except Exception as e:
        traceback.print_exc()
        return jsonify({"success": False, "error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
