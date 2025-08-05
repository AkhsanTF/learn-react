function List(props) {
  //   fruits.sort((a, b) => a.name.localeCompare(b.name)); //ALPHABETICAL SORT BY NAMES
  //   fruits.sort((a, b) => b.name.localeCompare(a.name)); //REVERSE ALPHABETICAL SORT BY NAMES
  //   fruits.sort((a, b) => a.calories - b.calories); //NUMERICAL SORT BY CALORIES
  // fruits.sort((a, b) => b.calories - a.calories); //REVERSE NUMERICAL SORT BY CALORIES

  const listItem = props.items;

  const listItems = listItem.map((fruit) => (
    <li key={fruit.id}>
      {fruit.name}: &nbsp;<b>{fruit.calories}</b>
    </li>
  ));

  return (
    <>
      <h3 className="list-category">{props.category} :</h3>
      <ol className="list-items">{listItems}</ol>
    </>
  );
}

export default List;
