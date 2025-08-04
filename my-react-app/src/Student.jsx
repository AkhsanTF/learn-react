import propTypes from "prop-types";

function Student(props) {
  return (
    <div className="student">
      <p>Name : {props.name}</p>
      <p>Age : {props.age}</p>
      <p>Student : {props.isStudent ? "Yes" : "no"}</p>
    </div>
  );
}
Student.propTypes = {};

export default Student;
