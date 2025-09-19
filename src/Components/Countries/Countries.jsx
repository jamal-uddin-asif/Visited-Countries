import { use, useState } from "react";
import Country from "../Country/Country";


const Countries = ({ countriesPromise }) => {
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  // console.log(countries)

  const [flags,setFlags] = useState([])
  const handleVisitedFlags = (country)=>{
    
    console.log('I am from Countries.........', country.flags.flags.png)
    const newFlags = [...flags, country.flags.flags.png]
    setFlags(newFlags)
    console.log(flags)
  }
   

  return (
    <div className="w-11/12 mx-auto my-4">
      <h1 className="font-bold text-2xl">Visited country: </h1>
        <div className="flex space-x-2">
            {
                flags.map(flag=><img className="h-14" src={flag} alt="" />)
            }
        </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 text-center  md:text-left gap-2">
        {countries.map((country) => (
          <Country key={country.cca3.cca3} 
          country={country}
         handleVisitedFlags={handleVisitedFlags}

          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
