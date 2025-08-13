import { UserContext } from "./ComponentA";
import { useContext } from "react";

function ComponentD() {
  const user = useContext(UserContext);

  return (
    <div className="box">
      <h1>Component D</h1>
      <h2>Hello again {user}</h2>
      <input ref />
    </div>
  );
}

export default ComponentD;
