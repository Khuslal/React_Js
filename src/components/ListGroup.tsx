function ListGroup() {
  const city = ["New York", "San Francisco", "Tokyo", "London", "Paris"];
  return (
    <>
      <h1>List Group</h1>
      <ul className="list-group">
        <li className="list-group-item">{city[0]}</li>
        <li className="list-group-item">{city[1]}</li>
        <li className="list-group-item">{city[2]}</li>
        <li className="list-group-item">{city[3]}</li>
        <li className="list-group-item">{city[4]}</li>
      </ul>
    </>
  );
}

export default ListGroup;
