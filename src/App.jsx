import { useState, useEffect } from 'react'
import {Link, Route, Routes} from "react-router-dom"
import { EgyPizza } from './EgyPizza.jsx';
import './App.css'


const Pizzak = ({pizzak}) => (
    <>
    <div className='card-container'>
    {pizzak.map(
      (pizza, index) => (
      <div className='card' key={index}>
        <div className='card-body'>
          <h2>{pizza.name}</h2>
          <img 
            style={{
              maxWidth: "1024px"
            }} 
            src={pizza.image_url} 
            alt="A pizzáról egy fénykép" 
            />
            <br />
          <Link to={"/egypizza/" + pizza.id}><i className='bi bi-eye'></i>Részletek</Link>
        </div>
        <br/>
      </div>
    ))}
    </div>
    </>
  );


export const App = () => {
  const [adatok, setAdatok] = useState([]);
  const serverURL = "https://pizza.sulla.hu/pizza";


  useEffect(() => {
    fetch(serverURL)
    .then((res) => (res.ok ? res.json() : []))
    .then((tartalom) => setAdatok(tartalom))
  }, []);

  return (
    <>
    <Routes>
      <Route path='/' element={<Pizzak pizzak={adatok}/>}></Route>
      <Route path='/egypizza/:pizzaId' element={<EgyPizza/>}></Route>
    </Routes>

    </>
  )
}

export default App;
