import "./App.css";
import Countries from "./Components/Countries/Countries";

const promise = async () => {
  const res = await fetch("https://openapi.programming-hero.com/api/all");
  return res.json();
};

const countriesPromise = promise();
// console.log(countriesPromise);
function App() {
  return (
    <>
      <Countries countriesPromise={countriesPromise}></Countries>
    </>
  );
}

export default App;
