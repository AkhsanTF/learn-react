//LEARNING COMPONENT
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Button from "./Button.jsx";
import Card from "./Card.jsx";
import Student from "./Student.jsx";
import UserGreeting from "./UserGreeting.jsx";
import List from "./List.jsx";
import PP from "./ProfilePicture.jsx";
import MyComponent from "./MyComponent.jsx";
import Delivery from "./Delivery.jsx";
import Car from "./Car.jsx";
import Cars from "./Cars.jsx";
import UseEffect from "./UseEffect.jsx";

//PRACTICE COMPONENT (PROGRAM)
import Counter from "./Counter.jsx";
import ColorPicker from "./ColorPicker.jsx";
import ToDoList from "./ToDoList.jsx";

function App() {
  // const fruits = [
  //   { id: 1, name: "apple", calories: 95 },
  //   { id: 2, name: "coconut", calories: 150 },
  //   { id: 3, name: "grape", calories: 65 },
  //   { id: 4, name: "banana", calories: 100 },
  //   { id: 5, name: "mango", calories: 120 },
  // ];

  // const vegetables = [
  //   { id: 6, name: "carrot", calories: 75 },
  //   { id: 7, name: "cabbage", calories: 140 },
  //   { id: 8, name: "cucumber", calories: 85 },
  //   { id: 9, name: "brocolli", calories: 90 },
  //   { id: 10, name: "spinach", calories: 94 },
  // ];

  return (
    <>
      {/* <Header></Header> */}

      {/* uncomment below jsx.element to see the code */}

      {/* <UserGreeting isLoggedIn={false} username="Zakt"></UserGreeting> */}

      {/* <Card></Card> */}

      {/* <Button></Button> */}

      {/* <Student name="Akhsan" age={30} isStudent={true}></Student> */}

      {/* <Student name="Bani" age={19} isStudent={false}></Student> */}

      {/* <Student name="Dimas" age={30} isStudent={false}></Student> */}

      {/* {fruits.length > 0 && <List items={fruits} category="Fruits"></List>} */}

      {/* {vegetables.length > 0 && (
        <List items={vegetables} category="Vegetables"></List>
      )} */}

      {/* <PP></PP> */}

      {/* <MyComponent></MyComponent> */}

      {/* COUNTER PROGRAM */}
      {/* <Counter></Counter> */}

      {/* <Delivery></Delivery> */}

      {/* COLOR PICKER PROGRAM  */}
      {/* <ColorPicker></ColorPicker> */}

      {/* <Car></Car> */}

      {/* <Cars></Cars> */}

      {/* TO DO LIST PROGRAM */}
      {/* <ToDoList></ToDoList> */}

      <UseEffect></UseEffect>

      {/* <Footer></Footer> */}
    </>
  );
}

export default App;
