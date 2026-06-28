import React, { useState } from "react";
import CarCard from "../CarCard.js/CarCard";

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  sortSection: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },

  button: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#4a90e2",
    color: "white",
    cursor: "pointer",
  },
};

export default function CarList({ cars, updateCar }) {
  const [sortType, setSortType] = useState("");
  const sortedCars = [...cars];

  if (sortType === "az") {
    sortedCars.sort((a, b) => a.vendor.localeCompare(b.vendor));
  }

  if (sortType === "za") {
    sortedCars.sort((a, b) => b.vendor.localeCompare(a.vendor));
  }

  if (sortType === "low") {
    sortedCars.sort((a, b) => Number(a.price) - Number(b.price));
  }

  if (sortType === "high") {
    sortedCars.sort((a, b) => Number(b.price) - Number(a.price));
  }

  return (
    <div>
      <div style={styles.sortSection}>
        <button
          type="button"
          style={styles.button}
          onClick={() => setSortType("az")}
        >
          A-Z
        </button>

        <button
          type="button"
          style={styles.button}
          onClick={() => setSortType("za")}
        >
          Z-A
        </button>

        <button
          type="button"
          style={styles.button}
          onClick={() => setSortType("low")}
        >
          Price
        </button>

        <button
          type="button"
          style={styles.button}
          onClick={() => setSortType("high")}
        >
          Price
        </button>
      </div>

      <div style={styles.container}>
        {sortedCars.map((car) => (
          <CarCard key={car.id} car={car} updateCar={updateCar} />
        ))}
      </div>
    </div>
  );
}
