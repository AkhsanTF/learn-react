import pic from "../assets/johan-beer.jpeg";

function Card() {
  return (
    <div className="card">
      <img className="card-image" src={pic} alt="Profile Picture" />
      <h2 className="card-title">Zakt</h2>
      <p className="card-text">Im an Informatics Engineering Student</p>
    </div>
  );
}

export default Card;
