import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Button from "./Button.jsx";
import Card from "./Card.jsx";
import Student from "./Student.jsx";

function App() {
  return (
    <>
      <Header></Header>
      <Card></Card>
      <Button></Button>
      <Student name="Akhsan" age={30} isStudent={true}></Student>
      <Student name="Bani" age={19} isStudent={false}></Student>
      <Student name="Dimas" age={30} isStudent={false}></Student>

      <Footer></Footer>
    </>
  );
}

export default App;
