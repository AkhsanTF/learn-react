import React, { useState } from "react";

function MyComponent() {
  const [name, setName] = useState("Zakt");
  const [age, setAge] = useState(0);
  const [employed, setEmployed] = useState(true);

  const updateName = () => {
    setName("SpongeBob");
  };
  const IncrementAge = () => {
    setAge(age + 1);
  };

  const toggleEmployedStatus = () => {
    setEmployed(!employed);
  };

  return (
    <div>
      <p>Name : {name}</p>
      <button onClick={updateName}>Set Name</button>
      <p>Age : {age}</p>
      <button onClick={IncrementAge}>Set Age</button>
      <p>Is Employed : {employed ? "yes" : "no"}</p>
      <button onClick={toggleEmployedStatus}>Toggle Status</button>
    </div>
  );
}

export default MyComponent;
