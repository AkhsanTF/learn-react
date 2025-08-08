import React, { useState } from "react";

function Cars() {
  const [cars, setCars] = useState([]);
  const [carYear, setYear] = useState(new Date().getFullYear());
  const [carMake, setMake] = useState("");
  const [carModel, setModel] = useState("");

  const addCar = () => {
    const newCar = {
      year: carYear,
      make: carMake,
      model: carModel,
    };

    setCars((c) => [...c, newCar]);
    setYear(new Date().getFullYear());
    setMake("");
    setModel("");
  };
  const removeCar = (index) => {
    setCars((c) => c.filter((_, i) => i !== index));
  };
  const yearChange = (event) => {
    setYear(event.target.value);
  };
  const makeChange = (event) => {
    setMake(event.target.value);
  };
  const modelChange = (event) => {
    setModel(event.target.value);
  };

  return (
    <>
      <h2>List of Car Objects</h2>
      <ul>
        {cars.map((car, index) => (
          <li key={index} onClick={() => removeCar(index)}>
            {car.year} {car.make} {car.model}
          </li>
        ))}
      </ul>

      <input type="number" value={carYear} onChange={yearChange} />
      <br />
      <input
        type="text"
        value={carMake}
        onChange={makeChange}
        placeholder="Add your car make"
      />
      <br />
      <input
        type="text"
        value={carModel}
        onChange={modelChange}
        placeholder="Add your car model"
      />
      <br />
      <button onClick={addCar}>Add Car</button>
    </>
  );
}

export default Cars;
