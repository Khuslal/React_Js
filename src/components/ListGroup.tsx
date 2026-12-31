function ListGroup() {
  const cities: Record<string, string> = {
    US: "New York",
    India: "Delhi",
    UK: "London",
    Japan: "Tokyo",
    Australia: "Sydney",
  };

  return (
    <>
      <h1>List Group</h1>
      <ul className="list-group">
        <li className="list-group-item">{cities.US}</li>
        <li className="list-group-item">{cities.Australia}</li>
        <li className="list-group-item">{cities.India}</li>
        <li className="list-group-item">{cities.UK}</li>
        <li className="list-group-item">{cities.Japan}</li>
      </ul>
    </>
  );
}

export default ListGroup;
