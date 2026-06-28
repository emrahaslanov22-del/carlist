import React, { useState } from "react";

const styles = {
  card: {
    width: "350px",
    border: "2px solid #4a90e2",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "20px",
    backgroundColor: "#ffffff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  title: {
    textAlign: "center",
    color: "#4a90e2",
    marginBottom: "15px",
  },

  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "15px",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
    padding: "8px 0",
    borderBottom: "1px solid #ddd",
  },

  label: {
    fontWeight: "bold",
  },

  button: {
    padding: "6px 12px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#4a90e2",
    color: "white",
    cursor: "pointer",
  },

  urlLabel: {
    maxWidth: "220px",
    wordBreak: "break-word",
  },

  editSection: {
    marginTop: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  input: {
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
};

export default function CarCard({ car, updateCar }) {
  const [isEditing, setIsEditing] = useState(false);

  const [editCar, setEditCar] = useState({
    model: car.model,
    vendor: car.vendor,
    price: car.price,
    imgUrl: car.imgUrl,
  });

  const handleVendorChange = (e) => {
    setEditCar({
      ...editCar,
      vendor: e.target.value,
    });
  };

  const handleModelChange = (e) => {
    setEditCar({
      ...editCar,
      model: e.target.value,
    });
  };

  const handlePriceChange = (e) => {
    setEditCar({
      ...editCar,
      price: e.target.value,
    });
  };

  const handleImgChange = (e) => {
    setEditCar({
      ...editCar,
      imgUrl: e.target.value,
    });
  };

  const handleSave = () => {
    updateCar(car.id, editCar);
    setIsEditing(false);
  };

  const openEdit = () => {
    setEditCar({
      model: car.model,
      vendor: car.vendor,
      price: car.price,
      imgUrl: car.imgUrl,
    });

    setIsEditing(!isEditing);
  };

  return (
    <div style={styles.card}>
      <h1 style={styles.title}>{car.vendor}</h1>

      <div style={styles.row}>
        <img style={styles.image} src={car.imgUrl} alt={car.model} />
      </div>

      <div style={styles.row}>
        <label style={styles.label}>Vendor: {car.vendor}</label>
      </div>

      <div style={styles.row}>
        <label style={styles.label}>Model: {car.model}</label>
      </div>

      <div style={styles.row}>
        <label style={styles.label}>Price: {car.price} $</label>
      </div>

      <div style={styles.row}>
        <label style={styles.urlLabel}>Image Url: {car.imgUrl}</label>
      </div>

      <button style={styles.button} onClick={openEdit}>
        {isEditing ? "Cancel" : "Update"}
      </button>

      {isEditing && (
        <div style={styles.editSection}>
          <input
            style={styles.input}
            type="text"
            placeholder="Vendor"
            value={editCar.vendor}
            onChange={handleVendorChange}
          />

          <input
            style={styles.input}
            type="text"
            placeholder="Model"
            value={editCar.model}
            onChange={handleModelChange}
          />

          <input
            style={styles.input}
            type="number"
            placeholder="Price"
            value={editCar.price}
            onChange={handlePriceChange}
          />

          <input
            style={styles.input}
            type="text"
            placeholder="Image Url"
            value={editCar.imgUrl}
            onChange={handleImgChange}
          />

          <button style={styles.button} onClick={handleSave}>
            Save
          </button>
        </div>
      )}
    </div>
  );
}
