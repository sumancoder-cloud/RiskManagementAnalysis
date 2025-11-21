# 🎯 AIR QUALITY RISK PREDICTION - Complete Step-by-Step Guide

## Project Goal
Build an **Air Quality Risk Prediction System** that predicts if a location is risky based on AQI and other factors.

---

## 📊 Risk Classification Table

| AQI Range | Status | Risk Level | Model Label |
|-----------|--------|------------|-------------|
| 0-50 | Good | Not Risky | 0 |
| 51-100 | Satisfactory | Low Risk (not risky) | 0 |
| 101-200 | Moderate | Risky | 1 |
| 201-300 | Poor | High Risk | 2 |
| >300 | Very Poor / Severe | Highly Risky | 3 |

**For beginners:** Start with **Binary Classification**
- 0 = Not Risky (AQI ≤ 100)
- 1 = Risky (AQI > 100)

---

## 🎨 Frontend Features (Final Goal)

### User Inputs:
1. **State** - Dropdown (e.g., Maharashtra, Bihar, Kerala)
2. **Area/City** - Dropdown or text input (e.g., Amravati, Purnia)
3. **Prominent Pollutant** - Dropdown (PM10, PM2.5, SO2, NO2, CO, O3)
4. **Number of Monitoring Stations** - Number input (integer)
5. **AQI Value** - Number input

### Output:
- **Risk Level**: Risky / Not Risky
- **Risk Category**: Good / Moderate / Poor / Severe
- **Confidence Score**: Prediction probability
- **Visualizations**: Risk meter, charts

---

## 📋 COMPLETE PROJECT ROADMAP

### **STEP 1: Data Exploration (15 minutes)**

**File:** `notebooks/01_exploration.ipynb`

**What to do:**
1. Import pandas
2. Load `data/raw/air_quality.csv`
3. Check:
   - First 5-10 rows
   - Column names
   - Data types
   - Shape (rows, columns)
   - Missing values count
   - Unique values in categorical columns

**Key Questions:**
- ✅ What columns exist?
- ✅ Is there: state, area, pollutant, stations, aqi_value?
- ✅ How many rows?
- ✅ Any missing data?

**Functions to learn:**
```python
pd.read_csv()          # Load CSV
df.head()              # First rows
df.info()              # Data types
df.shape               # Dimensions
df.isnull().sum()      # Missing values
df['column'].unique()  # Unique values
```

---

### **STEP 2: Create Risk Labels (10 minutes)**

**File:** Same notebook or new cell

**What to do:**
Create a new column `risk_level` based on AQI value

**Option A: Binary (Recommended First)**
- If AQI ≤ 100 → 0 (Not Risky)
- If AQI > 100 → 1 (Risky)

**Option B: Multi-class (Advanced)**
- 0-50 → 0
- 51-100 → 0
- 101-200 → 1
- 201-300 → 2
- >300 → 3

**Functions to learn:**
```python
df.apply()             # Apply function to column
np.where()             # Conditional logic
pd.cut()               # Bin numeric values
lambda functions       # Anonymous functions
```

---

### **STEP 3: Data Preprocessing (30 minutes)**

**File:** `notebooks/02_preprocessing.ipynb`

#### 3A. Handle Missing Values

**Options:**
- Drop rows with missing data: `df.dropna()`
- Fill with mean: `df.fillna(df.mean())`
- Fill with median: `df.fillna(df.median())`
- Fill with mode: `df.fillna(df.mode()[0])`

#### 3B. Encode Categorical Variables

**Problem:** ML models need numbers, not text!

**Categorical columns:**
- state
- area
- prominent_pollutants

**Solutions:**

**1. One-Hot Encoding** (for nominal data - no order)
```python
pd.get_dummies()       # Create binary columns
# Example: state → state_Bihar, state_Kerala, etc.
```

**2. Label Encoding** (for ordinal data - has order)
```python
from sklearn.preprocessing import LabelEncoder
# Example: pollutants → 0, 1, 2, 3...
```

**When to use which:**
- State/Area → One-Hot Encoding
- Pollutants → Either works
- AQI/Stations → Already numeric!

#### 3C. Feature Selection

**Select columns for training:**
- ✅ state (after encoding)
- ✅ area (after encoding)
- ✅ prominent_pollutants (after encoding)
- ✅ number_of_monitoring_stations
- ✅ aqi_value
- ❌ risk_level (this is TARGET, not feature!)

**Functions to learn:**
```python
df.drop()              # Remove columns
df[['col1', 'col2']]   # Select specific columns
```

---

### **STEP 4: Train ML Model (40 minutes)**

**File:** `notebooks/03_model_training.ipynb`

#### 4A. Split Data

**Why?** Need separate data to test model performance!

**Split:**
- 80% Training (teach the model)
- 20% Testing (evaluate performance)

**Functions to learn:**
```python
from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
```

#### 4B. Choose & Train Model

**For Binary Classification:**

**Option 1: Logistic Regression** (simplest)
```python
from sklearn.linear_model import LogisticRegression
model = LogisticRegression()
```

**Option 2: Random Forest** (best for beginners)
```python
from sklearn.ensemble import RandomForestClassifier
model = RandomForestClassifier()
```

**Option 3: Decision Tree** (easy to understand)
```python
from sklearn.tree import DecisionTreeClassifier
model = DecisionTreeClassifier()
```

**Training:**
```python
model.fit(X_train, y_train)    # Train
y_pred = model.predict(X_test)  # Predict
```

#### 4C. Evaluate Model

**Metrics to calculate:**

**1. Accuracy** - Overall correctness
```python
from sklearn.metrics import accuracy_score
accuracy = accuracy_score(y_test, y_pred)
```

**2. Confusion Matrix** - See true/false predictions
```python
from sklearn.metrics import confusion_matrix
cm = confusion_matrix(y_test, y_pred)
```

**3. Classification Report** - Precision, Recall, F1-score
```python
from sklearn.metrics import classification_report
print(classification_report(y_test, y_pred))
```

**Good Model:**
- Accuracy > 85%
- Balanced precision & recall

---

### **STEP 5: Save the Model (10 minutes)**

**File:** `notebooks/04_save_model.ipynb`

**What to save:**
1. Trained model
2. Encoders (for categorical variables)
3. Feature names
4. Any preprocessing steps

**Functions to learn:**
```python
import joblib

# Save model
joblib.dump(model, 'models/air_quality_model.pkl')

# Load model
model = joblib.load('models/air_quality_model.pkl')
```

---

### **STEP 6: Build Streamlit Frontend (1 hour)**

**File:** `app.py` (in root directory)

#### Frontend Structure:

**1. Title & Description**
```python
import streamlit as st
st.title("🌍 Air Quality Risk Predictor")
```

**2. Input Section**
```python
state = st.selectbox("Select State", ['Bihar', 'Kerala', ...])
area = st.text_input("Enter Area")
pollutant = st.selectbox("Pollutant", ['PM10', 'PM2.5', ...])
stations = st.number_input("Monitoring Stations", min_value=1)
aqi = st.number_input("AQI Value", min_value=0)
```

**3. Prediction Button**
```python
if st.button("Predict Risk"):
    # Load model
    model = joblib.load('models/air_quality_model.pkl')
    
    # Prepare input
    input_data = [[state, area, pollutant, stations, aqi]]
    
    # Predict
    prediction = model.predict(input_data)
    
    # Display result
    if prediction == 1:
        st.error("⚠️ RISKY LOCATION")
    else:
        st.success("✅ NOT RISKY")
```

**4. Display Risk Category**
```python
if aqi <= 50:
    st.info("Good Air Quality")
elif aqi <= 100:
    st.warning("Satisfactory")
elif aqi <= 200:
    st.warning("Moderate - Risky")
# ... etc
```

**Streamlit Cheat Sheet:**
```python
st.title()           # Main title
st.header()          # Section header
st.write()           # Display text
st.selectbox()       # Dropdown
st.number_input()    # Number input
st.button()          # Button
st.success()         # Green success box
st.error()           # Red error box
st.warning()         # Yellow warning box
st.info()            # Blue info box
```

**Run app:**
```bash
streamlit run app.py
```

---

### **STEP 7: Add Visualizations (30 minutes)**

**File:** Add to `app.py` or separate notebook

**Visualizations to create:**

**1. AQI Distribution** - Histogram
```python
import matplotlib.pyplot as plt
plt.hist(df['aqi_value'], bins=30)
```

**2. Risk by State** - Bar chart
```python
import seaborn as sns
sns.countplot(data=df, x='state', hue='risk_level')
```

**3. Risk by Pollutant** - Pie chart
```python
import plotly.express as px
fig = px.pie(df, names='prominent_pollutants')
st.plotly_chart(fig)
```

**4. Confusion Matrix** - Heatmap
```python
sns.heatmap(cm, annot=True, fmt='d')
```

**5. Feature Importance** - Bar chart
```python
importances = model.feature_importances_
plt.barh(feature_names, importances)
```

---

## 🚀 QUICK START CHECKLIST

```
☐ 1. Create notebook: 01_exploration.ipynb
☐ 2. Load CSV with pandas
☐ 3. Print first 5 rows
☐ 4. Check column names
☐ 5. Count missing values
☐ 6. Create risk_level column (based on AQI)
☐ 7. Handle missing values (drop or fill)
☐ 8. Encode categorical variables (one-hot)
☐ 9. Select features (X) and target (y)
☐ 10. Split data (80/20 train/test)
☐ 11. Train RandomForest model
☐ 12. Evaluate with accuracy & confusion matrix
☐ 13. Save model with joblib
☐ 14. Create app.py
☐ 15. Build Streamlit interface
☐ 16. Load model and make predictions
☐ 17. Add visualizations
☐ 18. Test with sample inputs
```

---

## 📚 Key Libraries & Functions Reference

### Pandas (Data Manipulation)
```python
pd.read_csv()          # Load data
df.head()              # View first rows
df.info()              # Data types
df.shape               # Dimensions
df.isnull().sum()      # Missing values
df.drop()              # Remove columns
df.fillna()            # Fill missing
pd.get_dummies()       # One-hot encode
df.apply()             # Apply function
```

### NumPy (Numerical Operations)
```python
np.where()             # Conditional logic
np.mean()              # Calculate mean
np.unique()            # Unique values
```

### Scikit-Learn (Machine Learning)
```python
train_test_split()           # Split data
RandomForestClassifier()     # Model
LogisticRegression()         # Model
model.fit()                  # Train
model.predict()              # Predict
accuracy_score()             # Accuracy
confusion_matrix()           # Confusion matrix
classification_report()      # Full report
LabelEncoder()               # Label encoding
```

### Streamlit (Frontend)
```python
st.title()             # Title
st.selectbox()         # Dropdown
st.number_input()      # Number input
st.button()            # Button
st.write()             # Display
st.success()           # Success message
st.plotly_chart()      # Show plot
```

### Visualization
```python
import matplotlib.pyplot as plt
import seaborn as sns
import plotly.express as px

plt.hist()             # Histogram
sns.countplot()        # Count plot
sns.heatmap()          # Heatmap
px.pie()               # Pie chart
plt.show()             # Display plot
```

---

## 💡 Common Issues & Solutions

### Issue 1: "NameError: name 'pd' is not defined"
**Solution:** Import pandas first: `import pandas as pd`

### Issue 2: "FileNotFoundError: No such file"
**Solution:** Check file path is correct, use `../data/raw/` from notebooks folder

### Issue 3: "ValueError: could not convert string to float"
**Solution:** Encode categorical variables first (one-hot or label encoding)

### Issue 4: Model accuracy is low (<70%)
**Solutions:**
- Check data quality
- Try different model (Random Forest vs Logistic Regression)
- Add more features
- Balance the dataset if classes are imbalanced

### Issue 5: Categorical encoding errors in prediction
**Solution:** Save and load the same encoder used during training

---

## 🎯 SUCCESS CRITERIA

### Your project is complete when:
- ✅ Model accuracy > 85%
- ✅ Frontend accepts 5 inputs
- ✅ Predictions are correct
- ✅ Risk categories display properly
- ✅ At least 3 visualizations
- ✅ Model is saved and loadable
- ✅ App runs without errors

---

## 📈 ESTIMATED TIME

| Step | Task | Time |
|------|------|------|
| 1 | Data Exploration | 15 min |
| 2 | Create Risk Labels | 10 min |
| 3 | Preprocessing | 30 min |
| 4 | Train Model | 40 min |
| 5 | Save Model | 10 min |
| 6 | Build Frontend | 60 min |
| 7 | Add Visualizations | 30 min |
| **TOTAL** | | **~3 hours** |

---

## 🚀 YOUR FIRST TASK (RIGHT NOW)

### Create: `notebooks/01_exploration.ipynb`

**Write code to:**
1. Import pandas
2. Load `../data/raw/air_quality.csv`
3. Print first 5 rows
4. Print column names
5. Print shape

**Run the notebook and share:**
- What columns do you see?
- How many rows?
- Any issues?

**Start coding NOW! Don't wait for permission - just write and experiment!** 💪

---

## 📞 When You're Stuck

**If you don't know the syntax:**
1. Google: "pandas load csv"
2. Google: "sklearn random forest example"
3. Check library documentation
4. Ask for help with specific error message

**Questions to ask:**
- "How do I [specific action]?"
- "What function do I use to [task]?"
- "I got error [error message], what does it mean?"

---

## 🎉 AFTER COMPLETION

Once air quality prediction works, you can:
1. ✅ Apply same steps to Water Quality
2. ✅ Combine both in one dashboard
3. ✅ Add more visualizations
4. ✅ Deploy online (Streamlit Cloud)
5. ✅ Add database to store predictions
6. ✅ Add user authentication

---

**Good luck! Start with Step 1 and work your way through. You got this!** 🚀
