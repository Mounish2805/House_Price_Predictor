function Amenities({ amenities, setAmenities }) {
  const amenityOptions = [
    {
      key: "Lift",
      label: "Lift",
      description: "Elevator access",
      icon: "↕",
    },
    {
      key: "Power_Backup",
      label: "Power Backup",
      description: "Backup electricity",
      icon: "⚡",
    },
    {
      key: "Security",
      label: "Security",
      description: "24/7 security",
      icon: "◈",
    },
    {
      key: "Gym",
      label: "Gym",
      description: "Fitness facility",
      icon: "⌁",
    },
    {
      key: "Swimming_Pool",
      label: "Swimming Pool",
      description: "Pool access",
      icon: "≋",
    },
  ];

  const handleToggle = (key) => {
    setAmenities((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  return (
    <div className="amenities-grid">
      {amenityOptions.map((amenity) => {
        const selected = amenities[amenity.key];

        return (
          <label
            key={amenity.key}
            className={`amenity-card ${selected ? "selected" : ""}`}
          >
            <input
              type="checkbox"
              checked={selected}
              onChange={() => handleToggle(amenity.key)}
            />

            <div className="amenity-icon">
              {amenity.icon}
            </div>

            <div className="amenity-info">
              <span className="amenity-name">
                {amenity.label}
              </span>

              <span className="amenity-description">
                {amenity.description}
              </span>
            </div>

            <div className="amenity-check">
              {selected ? "✓" : ""}
            </div>
          </label>
        );
      })}
    </div>
  );
}

export default Amenities;