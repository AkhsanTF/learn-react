import ComponentB from "./ComponentB";
import { useState, createContext } from "react";

export const UserContext = createContext();

function ComponentA() {
  const [user, setUser] = useState("Zakt");

  return (
    <div className="box">
      <h1>Component A</h1>
      <h2>Hi {user}</h2>
      <UserContext.Provider value={user}>
        <ComponentB></ComponentB>
      </UserContext.Provider>
    </div>
  );
}

export default ComponentA;
