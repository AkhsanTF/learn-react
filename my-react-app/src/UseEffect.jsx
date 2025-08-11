import { useState, useEffect } from "react";

// function UseEffect() {
//   const [count, setCount] = useState(0);

//   const [color, setColor] = useState("green");

//   useEffect(() => {
//     document.title = `Count : ${count} ${color}`;
//   }, [color]);

//   function addCount() {
//     setCount((c) => c + 1);
//   }
//   function subCount() {
//     setCount((c) => c - 1);
//   }

//   function changeColor() {
//     setColor((c) => (c === "green" ? "red" : "green"));
//   }

//   return (
//     <>
//       <p style={{ color: color }}>Count : {count}</p>
//       <button onClick={addCount}>Add</button>
//       <button onClick={subCount}>Subtract</button>
//       <button onClick={changeColor}>Change Color</button>
//     </>
//   );
// }

function UseEffect() {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  function handleResize() {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  }

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    console.log("Event Listener ADDED");

    return () => {
      window.removeEventListener("resize", handleResize);
      console.log("Event Listener REMOVED");
    };
  }, []);

  useEffect(() => {
    document.title = `${width}px x ${height}px `;
  }, [width, height]);

  return (
    <>
      <h2>Window Width : {width}px</h2>
      <h2>Window Height : {height}px</h2>
    </>
  );
}

export default UseEffect;
