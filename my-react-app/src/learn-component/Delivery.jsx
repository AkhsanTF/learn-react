import React, { useState } from "react";

function Delivery() {
  const [name, setName] = useState("Guest");
  const [qty, setQty] = useState(0);
  const [comment, setComment] = useState("");
  const [pay, setPay] = useState("");
  const [shipping, setShipping] = useState("");

  const nameChange = (event) => {
    setName(event.target.value);
  };
  const qtyChange = (event) => {
    setQty(event.target.value);
  };
  const commentChange = (event) => {
    setComment(event.target.value);
  };
  const payChange = (event) => {
    setPay(event.target.value);
  };
  const shippingChange = (event) => {
    setShipping(event.target.value);
  };

  return (
    <div>
      <input type="text" onChange={nameChange} />
      <p>Name : {name}</p>

      <input type="number" onChange={qtyChange} />
      <p>Quantity : {qty}</p>

      <textarea
        onChange={commentChange}
        placeholder="Enter delivery instructions"
      />
      <p>Comment : {comment}</p>

      <select onChange={payChange}>
        <option value="">Select an Option</option>
        <option value="Visa">Visa</option>
        <option value="Mastercard">Mastercard</option>
        <option value="Paypal">Paypal</option>
      </select>
      <p>Payment : {pay}</p>

      <label>
        <input
          type="radio"
          value="Pick Up"
          checked={shipping === "Pickup"}
          onChange={shippingChange}
        />
        Pick Up
      </label>
      <br />
      <label>
        <input
          type="radio"
          value="Delivery"
          checked={shipping === "Delivery"}
          onChange={shippingChange}
        />
        Delivery
      </label>
      <p>Shipping : {shipping}</p>
    </div>
  );
}

export default Delivery;
