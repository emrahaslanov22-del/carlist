import React, { useRef, useState } from "react";
import { useImmer } from "use-immer";
import carobj from "../../Object/CarObj";
import CarList from "../CarList/CarList";

const styles = {
  title: {
    textAlign: "center",
    color: "#4a90e2",
  },
  container: {
    display: "flex",
    alignItems: "flex-start",
    gap: "30px",
    padding: "20px",
  },

  formSection: {
    width: "320px",
    border: "2px solid #4a90e2",
    borderRadius: "10px",
    padding: "20px",
    backgroundColor: "#f5f9ff",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  label: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    fontWeight: "bold",
  },

  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "16px",
  },

  buttonSection: {
    marginTop: "20px",
  },

  button: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#4a90e2",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },

  listSection: {
    flex: 1,
  },
};

export default function Form() {
  const [cars, setCar] = useState([]);
  const [properties, setProperties] = useImmer(carobj);
  const nextId = useRef(1);

  const addCar = (e) => {
    e.preventDefault();

    if (
      properties.model.trim() !== "" &&
      properties.vendor.trim() !== "" &&
      properties.imgUrl.trim() !== "" &&
      properties.price.trim() !== ""
    ) {
      setCar([
        ...cars,
        {
          id: nextId.current,
          model: properties.model,
          vendor: properties.vendor,
          price: properties.price,
          imgUrl: properties.imgUrl,
        },
      ]);
      nextId.current += 1;
    } else {
      alert("Avtomobil melumatlari natamamdir");
    }
    setProperties(carobj);
  };

  const updateCar = (id, updatedCar) => {
    setCar(
      cars.map((car) => (car.id === id ? { ...car, ...updatedCar } : car)),
    );
  };

  const handleModelChange = (e) => {
    setProperties({
      ...properties,
      model: e.target.value,
    });
  };

  const handleVendorChange = (e) => {
    setProperties({
      ...properties,
      vendor: e.target.value,
    });
  };

  const handlePriceChange = (e) => {
    const value = e.target.value;

    if (value > -1) {
      setProperties({
        ...properties,
        price: e.target.value,
      });
    } else {
      alert("the price must not be negative");
    }
  };

  const handleImgChange = (e) => {
    setProperties({
      ...properties,
      imgUrl: e.target.value,
    });
  };

  return (
    <div style={styles.container}>
      <section style={styles.formSection}>
        <h1 style={styles.title}>Car form</h1>
        <form style={styles.form}>
          <label style={styles.label}>
            <input
              type="text"
              placeholder="Enter model"
              onChange={handleModelChange}
              value={properties.model}
              style={styles.input}
            />
          </label>

          <label style={styles.label}>
            <input
              type="text"
              placeholder="Enter vendor"
              onChange={handleVendorChange}
              value={properties.vendor}
              style={styles.input}
            />
          </label>

          <label style={styles.label}>
            <input
              type="number"
              placeholder="Enter price"
              onChange={handlePriceChange}
              value={properties.price}
              style={styles.input}
            />
          </label>

          <label style={styles.label}>
            <input
              type="text"
              placeholder="Enter image url"
              onChange={handleImgChange}
              value={properties.imgUrl}
              style={styles.input}
            />
          </label>

          <section style={styles.buttonSection}>
            <button onClick={addCar} type="button" style={styles.button}>
              Add
            </button>
          </section>
        </form>
      </section>

      <section style={styles.listSection}>
        <CarList cars={cars} updateCar={updateCar} />
      </section>
    </div>
  );
}
