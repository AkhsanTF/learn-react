function Button() {
  //inline css styling
  const styles = {
    backgroundColor: "hsl(200, 100%, 50%)",
    border: "0",
    padding: "10px 20px",
    borderRadius: "5px",
    cursor: "pointer",
  };
  //   return <button style={styles}>Click me</button>;

  //external css styling
  return <button className="button">Click me</button>;
}

export default Button;
