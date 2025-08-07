import React, { useState } from "react";

function Car() {
  const [car, setCar] = useState({
    year: 2025,
    make: "Ford",
    model: "Mustang",
  });

  const yearChange = (event) => {
    setCar((c) => ({ ...c, year: event.target.value }));
  };
  const makeChange = (event) => {
    setCar((c) => ({ ...c, make: event.target.value }));
  };
  const modelChange = (event) => {
    setCar((c) => ({ ...c, model: event.target.value }));
  };

  return (
    <>
      <p>
        Your Favourite car is : {car.year} {car.make} {car.model}
      </p>
      <input type="number" value={car.year} onChange={yearChange} /> <br />
      <input type="text" value={car.make} onChange={makeChange} /> <br />
      <input type="text" value={car.model} onChange={modelChange} />
    </>
  );
}

export default Car;
