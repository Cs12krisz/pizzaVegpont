import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom"


export const CardKomponens = ({pizza}) => (
<div className="card-container">
      <div className="card">
        <div className="card-body">
          <h4 className="card-title">
            {pizza.name}
          </h4>
          <img 
          style={{maxWidth: "900px"}}
          src={pizza.image_url} 
          alt="A pizzáról egy kép" />
          <br />
          <Link className="card-link" to="/">
            <i className="bi bi-arrow-left"></i>Vissza
          </Link>
        </div>
      </div>
  </div>
);

export const EgyPizza = () => {
  const [adat, setAdat] = useState([]);
  const params = useParams();
  const id = params.pizzaId;

  useEffect(() => {
    fetch(`https://pizza.sulla.hu/pizza/${id}`)
    .then((res) => (res.ok? res.json() : []))
    .then((tartalom) => setAdat(tartalom));
  }, [id])

  return (
    <div>
      <h1>Egy pizza</h1>
      <CardKomponens pizza={adat} />
    </div>

  )
}
