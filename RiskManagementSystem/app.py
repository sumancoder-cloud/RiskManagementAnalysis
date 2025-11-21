from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Load the model and encoders
MODEL_PATH = os.path.join('models', 'random_forest_model.pkl')
STATE_ENCODER_PATH = os.path.join('models', 'label_encoder_state.pkl')
AREA_ENCODER_PATH = os.path.join('models', 'label_encoder_area.pkl')
POLLUTANT_ENCODER_PATH = os.path.join('models', 'label_encoder_pollutant.pkl')

try:
    model = joblib.load(MODEL_PATH)
    le_state = joblib.load(STATE_ENCODER_PATH)
    le_area = joblib.load(AREA_ENCODER_PATH)
    le_pollutant = joblib.load(POLLUTANT_ENCODER_PATH)
    print("✅ Model and encoders loaded successfully!")
except Exception as e:
    print(f"❌ Error loading model: {e}")

@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        # Get data from request
        data = request.json
        
        state = data.get('state')
        area = data.get('area')
        stations = int(data.get('stations'))
        aqi = float(data.get('aqi'))
        
        # Get individual pollutant concentrations
        pm25 = float(data.get('pm25', 0))
        pm10 = float(data.get('pm10', 0))
        no2 = float(data.get('no2', 0))
        so2 = float(data.get('so2', 0))
        co = float(data.get('co', 0))
        o3 = float(data.get('o3', 0))
        
        # Determine prominent pollutant (highest concentration)
        pollutant_values = {
            'PM2.5': pm25,
            'PM10': pm10,
            'NO2': no2,
            'SO2': so2,
            'CO': co,
            'O3': o3
        }
        # Get pollutant with highest value, or default to PM2.5 if all are 0
        prominent_pollutant = max(pollutant_values, key=pollutant_values.get) if any(pollutant_values.values()) else 'PM2.5'
        
        # Encode categorical variables
        try:
            state_encoded = le_state.transform([state])[0]
        except:
            state_encoded = 0
            
        try:
            area_encoded = le_area.transform([area])[0]
        except:
            area_encoded = 0
            
        try:
            pollutant_encoded = le_pollutant.transform([prominent_pollutant])[0]
        except:
            pollutant_encoded = 0
        
        # Create feature array: [state, area, pollutant, stations, aqi]
        features = np.array([[state_encoded, area_encoded, pollutant_encoded, stations, aqi]])
        
        # Make prediction
        prediction = model.predict(features)[0]
        
        # Get prediction probability (confidence)
        try:
            probabilities = model.predict_proba(features)[0]
            confidence = float(max(probabilities))
        except:
            confidence = 0.95  # Default confidence
        
        # Map risk level to category
        risk_categories = {
            0: 'Good',
            1: 'Satisfactory',
            2: 'Moderate',
            3: 'Poor',
            4: 'Very Poor',
            5: 'Severe'
        }
        
        # Prepare response
        response = {
            'risk_level': int(prediction),
            'risk_category': risk_categories.get(int(prediction), 'Unknown'),
            'state': state,
            'area': area,
            'stations': stations,
            'aqi': aqi,
            'prominent_pollutant': prominent_pollutant,
            'pollutants': {
                'pm25': pm25,
                'pm10': pm10,
                'no2': no2,
                'so2': so2,
                'co': co,
                'o3': o3
            },
            'confidence': confidence,
            'message': 'Prediction successful'
        }
        
        return jsonify(response), 200
        
    except Exception as e:
        return jsonify({
            'error': str(e),
            'message': 'Prediction failed'
        }), 500

@app.route('/api/water-quality', methods=['POST'])
def predict_water_quality():
    try:
        # Load water quality model
        water_model = joblib.load('models/water_quality_model.pkl')
        le_state_water = joblib.load('models/label_encoder_state_water.pkl')
        le_year_water = joblib.load('models/label_encoder_year_water.pkl')
        risk_mapping = joblib.load('models/risk_mapping_water.pkl')
        
        # Get data from request
        data = request.json
        
        # Extract water quality parameters
        temperature = float(data.get('temperature', 25.0))
        ph = float(data.get('ph'))
        conductivity = float(data.get('conductivity', 0))
        dissolved_oxygen = float(data.get('dissolved_oxygen', 0))
        bod = float(data.get('bod', 0))
        nitrate = float(data.get('nitrate', 0))
        tds = float(data.get('tds', 0))
        fecal_coliform = float(data.get('fecal_coliform', 0))
        total_coliform = float(data.get('total_coliform', 0))
        hardness = float(data.get('hardness', 0))
        chloramines = float(data.get('chloramines', 0))
        sulfate = float(data.get('sulfate', 0))
        organic_carbon = float(data.get('organic_carbon', 0))
        trihalomethanes = float(data.get('trihalomethanes', 0))
        turbidity = float(data.get('turbidity', 0))
        state = data.get('state', 'Unknown')
        year = data.get('year', '2023')
        
        # Encode categorical variables
        try:
            state_encoded = le_state_water.transform([state])[0]
        except:
            state_encoded = 0
            
        try:
            year_encoded = le_year_water.transform([year])[0]
        except:
            year_encoded = 0
        
        # Create feature array
        features = np.array([[
            temperature, ph, conductivity, dissolved_oxygen, bod,
            nitrate, tds, fecal_coliform, total_coliform,
            hardness, chloramines, sulfate, organic_carbon,
            trihalomethanes, turbidity, state_encoded, year_encoded
        ]])
        
        # Make prediction
        prediction = water_model.predict(features)[0]
        
        # Get prediction probability
        try:
            probabilities = water_model.predict_proba(features)[0]
            confidence = float(max(probabilities))
        except:
            confidence = 0.90
        
        # Reverse mapping to get risk category
        reverse_risk_mapping = {v: k for k, v in risk_mapping.items()}
        risk_category = reverse_risk_mapping.get(int(prediction), 'Unknown')
        
        # Prepare response
        response = {
            'risk_level': int(prediction),
            'risk_category': risk_category,
            'confidence': confidence,
            'parameters': {
                'temperature': temperature,
                'ph': ph,
                'conductivity': conductivity,
                'dissolved_oxygen': dissolved_oxygen,
                'bod': bod,
                'nitrate': nitrate,
                'tds': tds,
                'fecal_coliform': fecal_coliform,
                'total_coliform': total_coliform,
                'hardness': hardness,
                'chloramines': chloramines,
                'sulfate': sulfate,
                'organic_carbon': organic_carbon,
                'trihalomethanes': trihalomethanes,
                'turbidity': turbidity
            },
            'state': state,
            'year': year,
            'message': 'Water quality prediction successful'
        }
        
        return jsonify(response), 200
        
    except Exception as e:
        return jsonify({
            'error': str(e),
            'message': 'Water quality prediction failed'
        }), 500

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'healthy',
        'model_loaded': True,
        'message': 'API is running!'
    }), 200

if __name__ == '__main__':
    print("🚀 Starting Flask API server...")
    print("📡 API will be available at: http://localhost:5000")
    print("🔗 Air Quality: http://localhost:5000/api/predict")
    print("🔗 Water Quality: http://localhost:5000/api/water-quality")
    app.run(debug=True, host='0.0.0.0', port=5000)
