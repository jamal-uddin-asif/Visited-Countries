import { use, useState } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesPromise }) => {
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  // console.log(countries)

  const [flags, setFlags] =useState([])
  // const[count, setCount] = useState(0)

  const handleVisitedFlags = (country) => {
    const newFlags = [...flags, country.flags.flags.png]
    setFlags(newFlags)

  };


  return (
    <div className="w-11/12 mx-auto my-4">
      <h1 className="font-bold text-2xl">Visited country: {flags.length}</h1>
      <div className="flex space-x-2 space-y-2 flex-wrap">
        {
          flags.map(flag=><img className="h-14" src={flag}></img>)
        }
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 text-center  md:text-left gap-2">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handleVisitedFlags={handleVisitedFlags}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
