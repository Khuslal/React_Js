interface CityItem {
  city: string;
  country: string;
}

function ListGroup() {
  const cities: CityItem[] = [
    { country: "US", city: "New York" },
    { country: "India", city: "Delhi" },
    { country: "UK", city: "London" },
    { country: "Japan", city: "Tokyo" },
    { country: "Australia", city: "Sydney" },
  ];

  return (
    <>
      <h1>List Group</h1>
      <ul className="list-group">
        <li className="list-group-item">
          {cities[0].country}: {cities[0].city}
        </li>
        <li className="list-group-item">
          {cities[1].country}: {cities[1].city}
        </li>
        <li className="list-group-item">
          {cities[2].country}: {cities[2].city}
        </li>
        <li className="list-group-item">
          {cities[3].country}: {cities[3].city}
        </li>
        <li className="list-group-item">
          {cities[4].country}: {cities[4].city}
        </li>
      </ul>
    </>
  );
}

export default ListGroup;
