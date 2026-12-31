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

  // cities = [];
  const getMessage = () => {
    return cities.length === 0 ? "No cities found" : null;
  };

  // event handler
  const handleClick = (item: CityItem) =>
    console.log(`${item.country} : ${item.city}`);
  return (
    <>
      <h1>List Group</h1>
      {getMessage()}
      <ul className="list-group">
        {cities.map((item) => (
          <li
            key={item.country}
            className="list-group-item"
            onClick={() => handleClick(item)}
          >
            {item.country} : {item.city}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
