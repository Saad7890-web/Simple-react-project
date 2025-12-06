import { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";
const Countries = ({ countriesPromise }) => {
  const [vistedCountries, setVisitedCountries] = useState([]);

  const countries = use(countriesPromise);

  const handleVisitedCountries = (country) => {
    console.log("handle countries clicked", country);
    const newVisitedCountry = [...vistedCountries, country];
    setVisitedCountries(newVisitedCountry);
  };

  return (
    <div>
      <h1>Traveling Countries: {countries.length}</h1>
      <h3>Traveled so far: {vistedCountries.length}</h3>
      <ol>
        {vistedCountries.map((country) => (
          <li>{country.name.common}</li>
        ))}
      </ol>

      <div className="countries">
        {countries.map((country) => (
          <Country
            key={country.name.official}
            handleVisitedCountries={handleVisitedCountries}
            country={country}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
