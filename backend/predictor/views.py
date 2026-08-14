import os
import json
import joblib
import pandas as pd

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.conf import settings


# Load the trained model once when Django starts
MODEL_PATH = os.path.join(
    settings.BASE_DIR.parent,
    "ml",
    "house_price_model.joblib"
)

model = joblib.load(MODEL_PATH)


@csrf_exempt
def predict_price(request):

    if request.method != "POST":
        return JsonResponse(
            {"error": "Only POST requests are allowed."},
            status=405
        )

    try:
        # ---------------------------------------------------------
        # Read JSON sent by React
        # ---------------------------------------------------------

        if request.content_type == "application/json":
            data = json.loads(request.body)

        # ---------------------------------------------------------
        # Also support normal form-data requests
        # This keeps our existing PowerShell test working.
        # ---------------------------------------------------------

        else:
            data = request.POST.dict()

        # ---------------------------------------------------------
        # Convert incoming data into a DataFrame
        # ---------------------------------------------------------

        input_data = pd.DataFrame([data])

        # ---------------------------------------------------------
        # Numerical fields
        # ---------------------------------------------------------

        numerical_fields = [
            "Area_sqft",
            "Bedrooms",
            "Bathrooms",
            "Balconies",
            "Floor",
            "Total_Floors",
            "Property_Age",
            "Parking",
            "Distance_Metro_km",
            "Distance_School_km",
            "Distance_Hospital_km",
            "Latitude",
            "Longitude",
        ]

        # ---------------------------------------------------------
        # Convert numerical values
        # ---------------------------------------------------------

        for field in numerical_fields:

            if field in input_data.columns:

                input_data[field] = pd.to_numeric(
                    input_data[field],
                    errors="raise"
                )

        # ---------------------------------------------------------
        # Make prediction
        # ---------------------------------------------------------

        prediction = model.predict(input_data)[0]

        # ---------------------------------------------------------
        # Return prediction
        # ---------------------------------------------------------

        return JsonResponse({
            "predicted_price_lakhs": round(float(prediction), 2),
            "predicted_price_inr": round(
                float(prediction) * 100000,
                2
            )
        })

    except json.JSONDecodeError:
        return JsonResponse(
            {"error": "Invalid JSON data received."},
            status=400
        )

    except Exception as e:
        return JsonResponse(
            {"error": str(e)},
            status=400
        )