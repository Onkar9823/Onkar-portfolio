// ---------------------------------------------------------------------------
// FEATURED PROJECTS — the one file to edit when a project changes.
//
// links.code / links.demo
//   Leave as '' (empty) until you have a REAL URL. While links.code is empty the
//   card shows a muted "Repository link coming soon" placeholder. links.demo is
//   shown only when it holds a real, working URL (otherwise nothing is rendered).
//   Example: code: 'https://github.com/Onkar9823/your-repo-name'
//
// metrics
//   Up to three headline numbers per project. Every figure comes from the
//   resume; do not add numbers you have not actually computed.
//
// highlights
//   Short bullets shown on the card (keep to 4). `features` is the full list
//   shown in the "View details" popup.
// ---------------------------------------------------------------------------

export const projects = [
  {
    id: 'customer-churn-prediction',
    title: 'Customer Churn Prediction System',
    category: 'Machine Learning',
    overview:
      'An end-to-end machine learning application that predicts customer churn and helps businesses identify customers likely to discontinue their services.',
    metrics: [
      { label: 'Accuracy', value: '80.55%' },
      { label: 'ROC-AUC', value: '0.8419' },
      { label: 'Records', value: '7,043' },
    ],
    highlights: [
      'Compared Logistic Regression, Decision Tree and Random Forest',
      'SHAP used to interpret the key churn drivers',
      'Individual customer risk scoring',
      'Bulk CSV predictions with downloadable results',
    ],
    features: [
      'Analyzed the IBM Telco Customer Churn dataset with 7,043 records and 21 features',
      'Compared Logistic Regression, Decision Tree and Random Forest algorithms',
      'Selected Logistic Regression with 80.55% accuracy and 0.8419 ROC-AUC',
      'Used SHAP to interpret the important churn drivers',
      'Built an interactive Streamlit application',
      'Individual customer risk scoring',
      'Bulk CSV predictions with downloadable results',
      'Interactive churn analytics dashboard',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'SHAP', 'Streamlit', 'Plotly', 'Joblib'],
    links: { code: 'https://github.com/Onkar9823/Customer-Churn-Prediciton', demo: '' },
  },
  {
    id: 'jet-engine-rul-prediction',
    title: 'Jet Engine Remaining Useful Life (RUL) Prediction',
    category: 'Predictive Maintenance',
    overview:
      "A predictive maintenance solution that estimates the remaining useful life of aircraft engines from sensor data in NASA's C-MAPSS FD001 dataset.",
    metrics: [
      { label: 'MAE', value: '10.83 cycles' },
      { label: 'RMSE', value: '16.01 cycles' },
      { label: 'R²', value: '0.853' },
    ],
    highlights: [
      '16,561 training and 4,070 validation records, 21 sensor features',
      '125-cycle piecewise RUL capping and median imputation',
      'Random Forest Regressor',
      'Engine and cycle selection with predicted-versus-actual diagnostics',
    ],
    features: [
      'Processed 16,561 training records and 4,070 validation records',
      'Worked with 21 sensor features',
      'Applied 125-cycle piecewise RUL capping and median imputation',
      'Trained a Random Forest Regressor',
      'Developed an interactive predictive maintenance dashboard',
      'Engine and cycle selection',
      'RUL predictions and predicted-versus-actual diagnostics',
      'Sensor telemetry visualization',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'Streamlit', 'Plotly'],
    links: { code: 'https://github.com/Onkar9823/Jet-Engine-RUL-Prediction', demo: '' },
  },
  {
    id: 'smart-energy-forecasting',
    title: 'Smart Energy Consumption Forecasting',
    category: 'Time-Series Forecasting',
    overview:
      'A forecasting application that analyzes household electricity consumption and predicts future energy demand from historical power data.',
    metrics: [
      { label: 'MAE', value: '0.3321 kWh' },
      { label: 'RMSE', value: '0.4833 kWh' },
      { label: 'Hourly obs.', value: '34,168' },
    ],
    highlights: [
      '2.07M minute-level records aggregated into hourly data',
      'Calendar, lag and rolling-window feature engineering',
      'Outperformed a persistence baseline',
      'Recursive 6, 12 and 24-hour forecasts with peak-load identification',
    ],
    features: [
      'Processed approximately 2.07 million minute-level records from the UCI household power consumption dataset',
      'Aggregated the data into 34,168 hourly observations',
      'Feature engineering with calendar, lag and rolling-window features',
      'Trained a Random Forest Regressor',
      'Outperformed a persistence baseline',
      'Interactive Streamlit forecasting application',
      'Recursive 6-hour, 12-hour and 24-hour predictions',
      'Total demand KPIs and peak-load identification',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'Streamlit', 'Plotly'],
    links: { code: 'https://github.com/Onkar9823/Smart-Energy-Consumption-Forecasting', demo: '' },
  },
  {
    id: 'spotify-music-pattern-analysis',
    title: 'Spotify Music Pattern Analysis Dashboard',
    category: 'Data Analysis & BI',
    overview:
      'A music data analysis of Spotify tracks, popularity, audio features and genres, using machine learning to segment music into distinct profiles.',
    metrics: [
      { label: 'Unique tracks', value: '89,741' },
      { label: 'Genres', value: '114' },
      { label: 'Music profiles', value: '7' },
    ],
    highlights: [
      '114,000 records cleaned and deduplicated into 89,741 unique tracks',
      'EDA, correlation analysis and SciPy hypothesis testing',
      'StandardScaler, PCA and K-Means clustering',
      'SQLite metrics and an interactive Power BI dashboard',
    ],
    features: [
      'Cleaned and deduplicated 114,000 Spotify records into 89,741 unique tracks',
      'Analyzed 114 music genres',
      'Performed exploratory data analysis and correlation analysis',
      'Conducted hypothesis testing using SciPy',
      'Applied StandardScaler and Principal Component Analysis (PCA)',
      'Used K-Means clustering to identify 7 music profiles',
      'Used SQLite to query analytical metrics',
      'Developed an interactive Power BI dashboard with KPI cards and slicers',
    ],
    tech: ['Python', 'Pandas', 'Jupyter Notebook', 'SciPy', 'Scikit-learn', 'SQLite', 'Power BI'],
    links: { code: 'https://github.com/Onkar9823/Spotify-Music-Pattern-Analysis', demo: '' },
  },
];
