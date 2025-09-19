import React, { useState } from "react";

const Country = ({ country,handleVisitedFlags}) => {
  
  const { name, flags, capital, population, region } = country;
  // console.log(country);

  const[visited, setVisited] = useState(false);
  const handleVisited = ()=>{
    setVisited(!visited)


  }




  return (
    <>
      <div className="border-1 border-blue-500 p-2   items-center space-x-2">
        <h1 className="font-semibold">Name: {name.common}</h1>
       
        <div>
          <img className="h-14 mx-auto md:mx-0" src={flags.flags.png} alt="" />
        </div>
        <p>Capital: {capital.capital[0]}</p>
        <span>population: {population.population}</span>
        <p>region: {region.region}</p>
        <button onClick={handleVisited} className={`bg-fuchsia-500 text-white p-1 rounded-xl hover:bg-emerald-500 ${visited && 'bg-green-500'}`}>{visited? 'Visited ': 'Not Visited'}</button>
        <button onClick={()=>handleVisitedFlags(country)} className={`bg-fuchsia-500 text-white p-1 rounded-xl hover:bg-emerald-500`}>Visited Flag</button>
      </div>
    </>
  );
};

export default Country;
