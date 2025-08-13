//LEARNING COMPONENT
import Header from "./learn-component/Header.jsx";
import Footer from "./learn-component/Footer.jsx";
import Button from "./learn-component/Button.jsx";
import Card from "./learn-component/Card.jsx";
import Student from "./learn-component/Student.jsx";
import UserGreeting from "./learn-component/UserGreeting.jsx";
import List from "./learn-component/List.jsx";
import PP from "./learn-component/ProfilePicture.jsx";
import MyComponent from "./learn-component/MyComponent.jsx";
import Delivery from "./learn-component/Delivery.jsx";
import Car from "./learn-component/Car.jsx";
import Cars from "./learn-component/Cars.jsx";
import UseEffect from "./learn-component/UseEffect.jsx";
import ComponentA from "./learn-component/ComponentA.jsx";

//PRACTICE COMPONENT (PROGRAM)
import Counter from "./practice-component/Counter.jsx";
import ColorPicker from "./practice-component/ColorPicker.jsx";
import ToDoList from "./practice-component/ToDoList.jsx";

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

      {/* <UseEffect></UseEffect> */}

      <ComponentA></ComponentA>

      {/* <Footer></Footer> */}
    </>
  );
}

export default App;
