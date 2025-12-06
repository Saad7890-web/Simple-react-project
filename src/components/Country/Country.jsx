import { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedCountries }) => {
  //   console.log(country.flag);

  const [visited, setVisited] = useState(false);

  const handleVisited = () => {
    // if (visited === true) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }

    setVisited(!visited);
    handleVisitedCountries(country);
  };
  return (
    <div className={`country ${visited && "country-visited "}`}>
      <h3>Name: {country.name.common}</h3>
      <p>{country.name.official}</p>
      <button onClick={handleVisited}>
        {visited ? "Visited" : "Not Visited"}
      </button>
    </div>
  );
};

export default Country;
