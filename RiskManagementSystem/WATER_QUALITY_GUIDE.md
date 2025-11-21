# Water Quality Prediction - Quick Start Guide

## 🚀 Setup Complete!

Your water quality prediction system is now ready to use!

## 📁 Files Created

### Backend (Flask API)
✅ `app.py` - Already has `/api/water-quality` endpoint configured

### Frontend (React Components)
✅ `frontend/src/WaterQualityApp.js` - Main water quality application
✅ `frontend/src/components/WaterQualityForm.js` - Input form (already exists)
✅ `frontend/src/components/WaterQualityResult.js` - Results display
✅ `frontend/src/MainApp.js` - Navigation between Air & Water Quality
✅ `frontend/src/index.js` - Updated entry point

## 🎯 How to Run

### Step 1: Train the Water Quality Model (if not already trained)

Open and run the notebook:
```
RiskManagementSystem/notebooks/water_quality_training.ipynb
```

Run all cells to generate:
- `models/water_quality_model.pkl`
- `models/label_encoder_state_water.pkl`
- `models/label_encoder_year_water.pkl`
- `models/risk_mapping_water.pkl`

### Step 2: Start the Flask Backend

```powershell
cd d:\RiskManageMentSystem\RiskManagementSystem
python app.py
```

The API will be available at:
- Air Quality: `http://localhost:5000/api/predict`
- Water Quality: `http://localhost:5000/api/water-quality`

### Step 3: Start the React Frontend

```powershell
cd d:\RiskManageMentSystem\RiskManagementSystem\frontend
npm start
```

The application will open at `http://localhost:3000`

## 🎨 Features

### Navigation
- **Toggle Button**: Switch between Air Quality and Water Quality analysis
- Located at the top center of the page

### Water Quality Form
Input 15 water quality parameters:
- 🌡️ Temperature, ⚗️ pH, ⚡ Conductivity
- 💧 Dissolved Oxygen, 🧪 BOD, 🔬 Nitrate
- 💎 TDS, 🦠 Coliform (Fecal & Total)
- 🪨 Hardness, 🧊 Chloramines, 💠 Sulfate
- 🌿 Organic Carbon, ⚗️ Trihalomethanes, 🌫️ Turbidity
- 📍 State, 📅 Year

### Risk Classification (6 Levels)
- **Level 0**: Good ✅ (Safe for consumption)
- **Level 1**: Satisfactory ✔️ (Acceptable quality)
- **Level 2**: Moderate ⚠️ (Monitoring needed)
- **Level 3**: Poor ⚠️ (Treatment recommended)
- **Level 4**: Very Poor ❌ (Not safe)
- **Level 5**: Severe 🚫 (Critical contamination)

### Results Display
- Risk level with color-coded badges
- Confidence score with animated progress bar
- Key parameter summary
- Health recommendations based on risk level
- WHO standards compliance information

## 🧪 Sample Test Data

### Good Water Quality
```json
{
  "temperature": 25.0,
  "ph": 7.2,
  "conductivity": 350.0,
  "dissolved_oxygen": 7.5,
  "bod": 1.5,
  "nitrate": 0.3,
  "tds": 400.0,
  "fecal_coliform": 0.0,
  "total_coliform": 0.0,
  "hardness": 200.0,
  "chloramines": 5.0,
  "sulfate": 250.0,
  "organic_carbon": 8.0,
  "trihalomethanes": 50.0,
  "turbidity": 2.0,
  "state": "Unknown",
  "year": "2020"
}
```

### Poor Water Quality
```json
{
  "temperature": 28.0,
  "ph": 8.8,
  "conductivity": 900.0,
  "dissolved_oxygen": 3.0,
  "bod": 8.0,
  "nitrate": 2.5,
  "tds": 1500.0,
  "fecal_coliform": 150.0,
  "total_coliform": 200.0,
  "hardness": 450.0,
  "chloramines": 12.0,
  "sulfate": 450.0,
  "organic_carbon": 20.0,
  "trihalomethanes": 100.0,
  "turbidity": 12.0,
  "state": "Unknown",
  "year": "2020"
}
```

## 📊 API Endpoints

### Water Quality Prediction
```
POST http://localhost:5000/api/water-quality
Content-Type: application/json

{
  "temperature": 25.0,
  "ph": 7.2,
  "conductivity": 350.0,
  "dissolved_oxygen": 7.5,
  "bod": 1.5,
  "nitrate": 0.3,
  "tds": 400.0,
  "fecal_coliform": 0.0,
  "total_coliform": 0.0,
  "hardness": 200.0,
  "chloramines": 5.0,
  "sulfate": 250.0,
  "organic_carbon": 8.0,
  "trihalomethanes": 50.0,
  "turbidity": 2.0,
  "state": "Unknown",
  "year": "2020"
}
```

### Response Format
```json
{
  "risk_level": 0,
  "risk_category": "Good",
  "confidence": 0.95,
  "parameters": { ... },
  "state": "Unknown",
  "year": "2020",
  "message": "Water quality prediction successful"
}
```

## ⚠️ Important Notes

1. **Model Training**: Ensure you run the notebook cells to train the model before using the API
2. **Model Files**: Check that all 4 `.pkl` files exist in the `models/` folder
3. **Port Conflicts**: Make sure ports 5000 (Flask) and 3000 (React) are available
4. **CORS**: Already configured in `app.py` for cross-origin requests

## 🐛 Troubleshooting

### "Model not found" error
- Run all cells in `water_quality_training.ipynb` to generate model files

### "Connection refused" error
- Make sure Flask server is running on port 5000
- Check `python app.py` is running without errors

### Prediction fails
- Verify all required parameters are provided
- Check that model files are not corrupted
- Review Flask terminal for error messages

## 🎉 You're Ready!

Your water quality prediction system is fully integrated with:
- ✅ Machine Learning model (6 risk levels)
- ✅ Flask REST API endpoint
- ✅ Beautiful React UI with animations
- ✅ Real-time predictions
- ✅ Navigation between Air & Water Quality

Happy analyzing! 💧🔬
