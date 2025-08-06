function Button() {
  //inline css styling
  // const styles = {
  //   backgroundColor: "hsl(200, 100%, 50%)",
  //   border: "0",
  //   padding: "10px 20px",
  //   borderRadius: "5px",
  //   cursor: "pointer",
  // };
  //   return <button style={styles}>Click me</button>;

  const handleClick = () => console.log("Ouch!");
  const handleClick2 = (name) => console.log(`Stop clicking me ${name}!`);

  let count = 0;
  const handleClick3 = (name) => {
    if (count < 3) {
      count++;
      console.log(`${name} you clicked me ${count} times!`);
    } else {
      console.log(`Stop clicking me ${name}`);
    }
  };

  const handleClick4 = (e) => (e.target.textContent = "Ouch!");

  //external css styling
  return (
    <button className="button" onClick={(e) => handleClick4(e)}>
      Click me
    </button>
  );
}

export default Button;
