import { useState } from "react";
import PropertyForm from "./components/PropertyForm";
import LOCATION_PROFILES from "./locationProfiles";
import "./App.css";

function App() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePrediction = async (propertyData) => {
    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      /*
       * Get the hidden location information
       * associated with the selected locality.
       */
      const locationProfile =
        LOCATION_PROFILES[propertyData.Locality] || {
          Latitude: 17.385,
          Longitude: 78.4867,
          Distance_Metro_km: 5,
          Distance_School_km: 3,
          Distance_Hospital_km: 3,
        };

      /*
       * Combine the user's visible form data
       * with the hidden location features.
       */
      const completeData = {
        ...propertyData,
        ...locationProfile,
      };

      console.log("Sending prediction data:", completeData);

      /*
       * Send the data to Django.
       */
      const response = await fetch(
        "http://127.0.0.1:8000/api/predict/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(completeData),
        }
      );

      /*
       * Convert Django's response to JSON.
       */
      const result = await response.json();

      /*
       * If Django returns an error,
       * show it to the user.
       */
      if (!response.ok) {
        throw new Error(
          result.error || "Prediction request failed."
        );
      }

      /*
       * Store the prediction returned by Django.
       */
      setPrediction(result);

    } catch (err) {
      console.error("Prediction error:", err);

      setError(
        err.message ||
        "Something went wrong while predicting the price."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      {/* ================================
          HERO
      ================================= */}

      <header className="hero">

        <div className="hero-content">

          <div className="badge">
            Hyderabad Real Estate
          </div>

          <h1>
            Property Price
            <span> Predictor</span>
          </h1>

          <p>
            Estimate the value of a Hyderabad property
            using its location, features and amenities.
          </p>

        </div>

      </header>


      {/* ================================
          MAIN
      ================================= */}

      <main className="main-container">

        <div className="form-card">

          <PropertyForm
            onSubmit={handlePrediction}
          />

        </div>


        {/* ================================
            LOADING
        ================================= */}

        {loading && (
          <div className="prediction-status">
            <div className="loader"></div>

            <p>
              Analyzing your property...
            </p>
          </div>
        )}


        {/* ================================
            ERROR
        ================================= */}

        {error && (
          <div className="prediction-error">

            <strong>
              Prediction failed
            </strong>

            <p>
              {error}
            </p>

          </div>
        )}


        {/* ================================
            PREDICTION RESULT
        ================================= */}

        {prediction && !loading && (
          <div className="prediction-result">

            <div className="result-label">
              ESTIMATED PROPERTY VALUE
            </div>

            <div className="result-price">
              ₹{Number(
                prediction.predicted_price_lakhs
              ).toFixed(2)} Lakh
            </div>

            <p className="result-subtitle">
              Approximate market value based on
              the property details provided.
            </p>

          </div>
        )}

      </main>

    </div>
  );
}

export default App;