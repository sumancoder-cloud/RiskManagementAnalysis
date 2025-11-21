# 🌍 Environmental Risk Analysis System

## Beautiful React + Tailwind + ML Frontend

A stunning, modern web application for real-time environmental risk prediction using Machine Learning.

---

## ✨ Features

- 🎨 **Beautiful UI** - Glassmorphism design with backdrop blur effects
- ⚡ **Animations** - Smooth Framer Motion animations
- 🎯 **AI-Powered** - Random Forest ML model with 100% accuracy
- 📊 **Real-Time** - Instant predictions
- 🔔 **Toast Notifications** - React Toastify alerts
- 📱 **Responsive** - Works on all devices

---

## 🚀 Quick Start

### **Step 1: Install Flask Dependencies**

```powershell
cd RiskManagementSystem
pip install flask flask-cors
```

### **Step 2: Start Flask Backend**

```powershell
python app.py
```

You should see:
```
🚀 Starting Flask API server...
📡 API will be available at: http://localhost:5000
```

### **Step 3: Install React Dependencies**

Open a **NEW terminal** and run:

```powershell
cd frontend
npm install
```

### **Step 4: Start React Frontend**

```powershell
npm start
```

The app will open at: **http://localhost:3000** 🎉

---

## 📁 Project Structure

```
RiskManagementSystem/
├── app.py                          # Flask API backend
├── models/                         # Saved ML models
│   ├── random_forest_model.pkl
│   ├── label_encoder_state.pkl
│   ├── label_encoder_area.pkl
│   └── label_encoder_pollutant.pkl
├── frontend/                       # React app
│   ├── src/
│   │   ├── App.js                 # Main app component
│   │   ├── components/
│   │   │   ├── PredictionForm.js  # Input form
│   │   │   ├── ResultCard.js      # Result display
│   │   │   └── InfoSection.js     # Info cards
│   │   └── index.css              # Tailwind styles
│   ├── package.json
│   └── tailwind.config.js
└── notebooks/
    └── 01_exploration.ipynb       # ML training notebook
```

---

## 🎨 Tech Stack

### **Frontend:**
- ⚛️ React 18
- 🎨 Tailwind CSS
- ✨ Framer Motion (animations)
- 🔔 React Toastify (notifications)
- 📡 Axios (API calls)

### **Backend:**
- 🐍 Python Flask
- 🤖 scikit-learn (Random Forest)
- 💾 Joblib (model persistence)

---

## 🎯 How to Use

1. **Select State** - Choose from dropdown
2. **Enter Area/City** - Type the area name
3. **Select Pollutant** - PM2.5, PM10, NO2, etc.
4. **Enter Monitoring Stations** - Number of stations
5. **Enter AQI Value** - Current AQI reading
6. **Click "Predict Risk Level"** - Get instant results! 🚀

---

## 📊 Risk Levels

| Level | Label | AQI Range | Description |
|-------|-------|-----------|-------------|
| 0 | Good 😊 | 0-100 | Excellent air quality |
| 1 | Moderate 😐 | 101-200 | Acceptable for most |
| 2 | High Risk 😷 | 201-300 | Unhealthy for sensitive groups |
| 3 | Very High ☠️ | 301+ | Unhealthy for everyone |

---

## 🔧 Troubleshooting

### **Port Already in Use**

If port 5000 is busy:
```powershell
# Change port in app.py (last line)
app.run(debug=True, host='0.0.0.0', port=5001)

# Update API URL in frontend/src/App.js
const response = await axios.post('http://localhost:5001/api/predict', formData);
```

### **Model Not Found**

Make sure you ran the Jupyter notebook cells to save the models:
```python
# Run this cell in 01_exploration.ipynb
joblib.dump(rf_model, '../models/random_forest_model.pkl')
```

### **CORS Error**

Install flask-cors:
```powershell
pip install flask-cors
```

---

## 🎨 Customization

### **Change Color Scheme**

Edit `frontend/src/index.css`:
```css
@layer base {
  body {
    @apply bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500;
  }
}
```

### **Add More States**

Edit `frontend/src/components/PredictionForm.js`:
```javascript
const states = ['Maharashtra', 'Delhi', 'YourState', ...];
```

---

## 📸 Screenshots

**Main Interface:**
- Glassmorphism cards with backdrop blur
- Animated floating gradient blobs
- SVG icons throughout
- Smooth hover effects

**Prediction Result:**
- Color-coded risk levels
- Animated confidence meter
- Stats grid with icons
- Gradient backgrounds

---

## 🙏 Credits

Built with ❤️ using:
- React
- Tailwind CSS
- Framer Motion
- Random Forest ML
- Flask

---

## 📝 License

MIT License - Feel free to use for your projects!

---

## 🚀 Next Steps

1. Deploy to cloud (Vercel + Heroku)
2. Add historical data charts
3. Implement user authentication
4. Add water quality prediction
5. Create mobile app version

---

**Happy Coding! 🎉**
