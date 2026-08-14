import { useMemo, useState } from "react";
import Amenities from "./Amenities";

/*
|--------------------------------------------------------------------------
| OPTIONS FROM THE FINAL DATASET
|--------------------------------------------------------------------------
*/

const LOCALITIES = [
  "Abids",
  "Adibatla",
  "Alwal",
  "Ameenpur",
  "Ameerpet",
  "Attapur",
  "Bachupally",
  "Badangpet",
  "Balapur",
  "Bandlaguda Jagir",
  "Banjara Hills",
  "Beeramguda",
  "Begumpet",
  "Boduppal",
  "Bollaram",
  "Bowenpally",
  "Champapet",
  "Chandanagar",
  "Dilsukhnagar",
  "ECIL",
  "Film Nagar",
  "Financial District",
  "Gachibowli",
  "Ghatkesar",
  "Habsiguda",
  "Hafeezpet",
  "Hayathnagar",
  "Himayat Nagar",
  "Hitech City",
  "Isnapur",
  "Jubilee Hills",
  "Kapra",
  "Karmanghat",
  "Khairatabad",
  "Khajaguda",
  "Kismatpur",
  "Kokapet",
  "Kollur",
  "Kompally",
  "Kondapur",
  "Kothaguda",
  "Kothapet",
  "LB Nagar",
  "Lakdikapul",
  "Madhapur",
  "Madinaguda",
  "Maheshwaram",
  "Malkajgiri",
  "Mallapur",
  "Manikonda",
  "Masab Tank",
  "Meerpet",
  "Mehdipatnam",
  "Miyapur",
  "Nacharam",
  "Nagole",
  "Nallagandla",
  "Nampally",
  "Nanakramguda",
  "Narsingi",
  "Neknampur",
  "Neredmet",
  "Nizampet",
  "Old Alwal",
  "Osman Nagar",
  "Patancheru",
  "Peerzadiguda",
  "Pocharam",
  "Pragathi Nagar",
  "Punjagutta",
  "Puppalaguda",
  "Quthbullapur",
  "Raidurg",
  "Rajendra Nagar",
  "Ramanthapur",
  "Safilguda",
  "Sainikpuri",
  "Saroornagar",
  "Shamshabad",
  "Somajiguda",
  "Suchitra",
  "Tarnaka",
  "Tellapur",
  "Tolichowki",
  "Tukkuguda",
  "Uppal",
  "Vanasthalipuram",
];

const PROPERTY_TYPES = [
  "Apartment",
  "Builder Floor",
  "Independent House",
  "Villa",
];

const FURNISHING_OPTIONS = [
  "Fully Furnished",
  "Semi-Furnished",
  "Unfurnished",
];

const FACING_OPTIONS = [
  "East",
  "North",
  "North-East",
  "North-West",
  "South",
  "South-East",
  "South-West",
  "West",
];

const WATER_SUPPLY_OPTIONS = [
  "12 Hours",
  "24x7",
  "Limited",
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

function PropertyForm({ onSubmit }) {
  /*
  |--------------------------------------------------------------------------
  | FORM STATE
  |--------------------------------------------------------------------------
  */

  const [formData, setFormData] = useState({
    Locality: "",
    Property_Type: "",
    Area_sqft: "",
    Bedrooms: "",
    Bathrooms: "",
    Balconies: "",
    Floor: "",
    Total_Floors: "",
    Property_Age: "",
    Furnished: "",
    Parking: "",
    Facing: "",
    Water_Supply: "",
  });

  /*
  |--------------------------------------------------------------------------
  | AMENITIES STATE
  |--------------------------------------------------------------------------
  */

  const [amenities, setAmenities] = useState({
    Lift: false,
    Power_Backup: false,
    Security: false,
    Gym: false,
    Swimming_Pool: false,
  });

  /*
  |--------------------------------------------------------------------------
  | LOCALITY SEARCH STATE
  |--------------------------------------------------------------------------
  */

  const [localitySearch, setLocalitySearch] = useState("");
  const [showLocalities, setShowLocalities] = useState(false);

  /*
  |--------------------------------------------------------------------------
  | FILTER LOCALITIES
  |--------------------------------------------------------------------------
  */

  const filteredLocalities = useMemo(() => {
    const search = localitySearch.trim().toLowerCase();

    if (!search) {
      return LOCALITIES;
    }

    return LOCALITIES.filter((locality) =>
      locality.toLowerCase().includes(search)
    );
  }, [localitySearch]);

  /*
  |--------------------------------------------------------------------------
  | NORMAL INPUT CHANGE
  |--------------------------------------------------------------------------
  */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /*
  |--------------------------------------------------------------------------
  | LOCALITY SELECT
  |--------------------------------------------------------------------------
  */

  const handleLocalitySelect = (locality) => {
    setFormData((previous) => ({
      ...previous,
      Locality: locality,
    }));

    setLocalitySearch(locality);
    setShowLocalities(false);
  };

  /*
  |--------------------------------------------------------------------------
  | FORM SUBMIT
  |--------------------------------------------------------------------------
  */

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = {
      ...formData,

      /*
      | Convert numeric fields from strings to numbers.
      */

      Area_sqft: Number(formData.Area_sqft),
      Bedrooms: Number(formData.Bedrooms),
      Bathrooms: Number(formData.Bathrooms),
      Balconies: Number(formData.Balconies),
      Floor: Number(formData.Floor),
      Total_Floors: Number(formData.Total_Floors),
      Property_Age: Number(formData.Property_Age),
      Parking: Number(formData.Parking),

      /*
      | Convert checkbox values to the exact
      | Yes / No values expected by our backend.
      */

      Lift: amenities.Lift ? "Yes" : "No",
      Power_Backup: amenities.Power_Backup ? "Yes" : "No",
      Security: amenities.Security ? "Yes" : "No",
      Gym: amenities.Gym ? "Yes" : "No",
      Swimming_Pool: amenities.Swimming_Pool ? "Yes" : "No",
    };

    /*
    | Send the complete prediction payload
    | to the parent component.
    */

    if (onSubmit) {
      onSubmit(payload);
    } else {
      console.log("Prediction payload:", payload);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (
    <form className="property-form" onSubmit={handleSubmit}>

      {/* ================================================================
          SECTION 01 — PROPERTY DETAILS
      ================================================================= */}

      <section className="form-section">

        <div className="section-heading">

          <span className="section-number">
            01
          </span>

          <div>
            <h2>Property Details</h2>

            <p>
              Tell us about the property you're evaluating.
            </p>
          </div>

        </div>


        <div className="form-grid">

          {/* ------------------------------------------------------------
              LOCALITY
          ------------------------------------------------------------- */}

          <div className="form-group locality-group">

            <label htmlFor="locality-search">
              Locality
            </label>

            <div className="search-select">

              <input
                id="locality-search"
                type="text"
                value={localitySearch}
                placeholder="Search Hyderabad locality..."
                autoComplete="off"
                required
                onChange={(event) => {
                  setLocalitySearch(event.target.value);

                  setFormData((previous) => ({
                    ...previous,
                    Locality: event.target.value,
                  }));

                  setShowLocalities(true);
                }}
                onFocus={() => {
                  setShowLocalities(true);
                }}
              />

              <span className="dropdown-icon">
                ▾
              </span>


              {showLocalities && (
                <div className="locality-dropdown">

                  {filteredLocalities.length > 0 ? (

                    filteredLocalities.map((locality) => (

                      <button
                        type="button"
                        key={locality}
                        className="locality-option"
                        onClick={() => {
                          handleLocalitySelect(locality);
                        }}
                      >
                        {locality}
                      </button>

                    ))

                  ) : (

                    <div className="no-results">
                      No locality found
                    </div>

                  )}

                </div>
              )}

            </div>

          </div>


          {/* ------------------------------------------------------------
              PROPERTY TYPE
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Property_Type">
              Property Type
            </label>

            <select
              id="Property_Type"
              name="Property_Type"
              value={formData.Property_Type}
              onChange={handleChange}
              required
            >

              <option value="">
                Select property type
              </option>

              {PROPERTY_TYPES.map((type) => (

                <option
                  key={type}
                  value={type}
                >
                  {type}
                </option>

              ))}

            </select>

          </div>


          {/* ------------------------------------------------------------
              AREA
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Area_sqft">
              Area
              <span className="unit">
                sq.ft.
              </span>
            </label>

            <input
              id="Area_sqft"
              name="Area_sqft"
              type="number"
              min="100"
              placeholder="1800"
              value={formData.Area_sqft}
              onChange={handleChange}
              required
            />

          </div>


          {/* ------------------------------------------------------------
              BEDROOMS
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Bedrooms">
              Bedrooms
            </label>

            <input
              id="Bedrooms"
              name="Bedrooms"
              type="number"
              min="1"
              placeholder="3"
              value={formData.Bedrooms}
              onChange={handleChange}
              required
            />

          </div>


          {/* ------------------------------------------------------------
              BATHROOMS
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Bathrooms">
              Bathrooms
            </label>

            <input
              id="Bathrooms"
              name="Bathrooms"
              type="number"
              min="1"
              placeholder="3"
              value={formData.Bathrooms}
              onChange={handleChange}
              required
            />

          </div>


          {/* ------------------------------------------------------------
              BALCONIES
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Balconies">
              Balconies
            </label>

            <input
              id="Balconies"
              name="Balconies"
              type="number"
              min="0"
              placeholder="2"
              value={formData.Balconies}
              onChange={handleChange}
              required
            />

          </div>


          {/* ------------------------------------------------------------
              PROPERTY AGE
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Property_Age">
              Property Age
              <span className="unit">
                years
              </span>
            </label>

            <input
              id="Property_Age"
              name="Property_Age"
              type="number"
              min="0"
              placeholder="5"
              value={formData.Property_Age}
              onChange={handleChange}
              required
            />

          </div>

        </div>

      </section>


      {/* ================================================================
          SECTION 02 — BUILDING DETAILS
      ================================================================= */}

      <section className="form-section">

        <div className="section-heading">

          <span className="section-number">
            02
          </span>

          <div>
            <h2>Building & Interior</h2>

            <p>
              Additional details that influence property value.
            </p>
          </div>

        </div>


        <div className="form-grid">

          {/* ------------------------------------------------------------
              FLOOR
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Floor">
              Floor Number
            </label>

            <input
              id="Floor"
              name="Floor"
              type="number"
              min="0"
              placeholder="8"
              value={formData.Floor}
              onChange={handleChange}
              required
            />

          </div>


          {/* ------------------------------------------------------------
              TOTAL FLOORS
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Total_Floors">
              Total Floors
            </label>

            <input
              id="Total_Floors"
              name="Total_Floors"
              type="number"
              min="1"
              placeholder="20"
              value={formData.Total_Floors}
              onChange={handleChange}
              required
            />

          </div>


          {/* ------------------------------------------------------------
              PARKING
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Parking">
              Parking Spaces
            </label>

            <input
              id="Parking"
              name="Parking"
              type="number"
              min="0"
              max="10"
              placeholder="2"
              value={formData.Parking}
              onChange={handleChange}
              required
            />

          </div>


          {/* ------------------------------------------------------------
              FURNISHING
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Furnished">
              Furnishing
            </label>

            <select
              id="Furnished"
              name="Furnished"
              value={formData.Furnished}
              onChange={handleChange}
              required
            >

              <option value="">
                Select furnishing
              </option>

              {FURNISHING_OPTIONS.map((option) => (

                <option
                  key={option}
                  value={option}
                >
                  {option}
                </option>

              ))}

            </select>

          </div>


          {/* ------------------------------------------------------------
              FACING
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Facing">
              Facing
            </label>

            <select
              id="Facing"
              name="Facing"
              value={formData.Facing}
              onChange={handleChange}
              required
            >

              <option value="">
                Select direction
              </option>

              {FACING_OPTIONS.map((option) => (

                <option
                  key={option}
                  value={option}
                >
                  {option}
                </option>

              ))}

            </select>

          </div>


          {/* ------------------------------------------------------------
              WATER SUPPLY
          ------------------------------------------------------------- */}

          <div className="form-group">

            <label htmlFor="Water_Supply">
              Water Supply
            </label>

            <select
              id="Water_Supply"
              name="Water_Supply"
              value={formData.Water_Supply}
              onChange={handleChange}
              required
            >

              <option value="">
                Select water supply
              </option>

              {WATER_SUPPLY_OPTIONS.map((option) => (

                <option
                  key={option}
                  value={option}
                >
                  {option}
                </option>

              ))}

            </select>

          </div>

        </div>

      </section>


      {/* ================================================================
          SECTION 03 — AMENITIES
      ================================================================= */}

      <section className="form-section">

        <div className="section-heading">

          <span className="section-number">
            03
          </span>

          <div>
            <h2>Amenities</h2>

            <p>
              Select the facilities available with the property.
            </p>
          </div>

        </div>


        <Amenities
          amenities={amenities}
          setAmenities={setAmenities}
        />

      </section>


      {/* ================================================================
          SUBMIT
      ================================================================= */}

      <button
        type="submit"
        className="predict-button"
      >

        <span>
          Estimate Property Price
        </span>

        <span className="button-arrow">
          →
        </span>

      </button>

    </form>
  );
}

export default PropertyForm;