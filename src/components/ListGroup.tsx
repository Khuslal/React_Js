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
        {cities.map((city) => (
          <li className="list-group-item">{city.country} : {city.city}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
