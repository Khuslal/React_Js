interface CityItem {
  city: string;
  country: string;
}

function ListGroup() {
  let cities: CityItem[] = [
    { country: "US", city: "New York" },
    { country: "India", city: "Delhi" },
    { country: "UK", city: "London" },
    { country: "Japan", city: "Tokyo" },
    { country: "Australia", city: "Sydney" },
  ];

  cities = [];
  const getMessage = () => {
    return cities.length === 0 ? "No cities found" : null;
  };
  return (
    <>
      <h1>List Group</h1>
      {getMessage()}
      <ul className="list-group">
        {cities.map((city) => (
          <li className="list-group-item">
            {city.country} : {city.city}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
