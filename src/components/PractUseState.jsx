import { useState } from 'react';

function FavoriteColor() {
  const [color, setColor] = useState("red");
  const [tipo, setTipo] = useState("");
  const changeColor = () => {
    setColor("blue");
  }
  const changeTipo = (e) => {
    setTipo(e.target.value);
  }
  return (
    <>
        <h1>My favorite color is {color} {tipo}!</h1>
        <button
          type="button"
          onClick={changeColor}>
          Change color
        </button>
        <select onChange={changeTipo}>
          <option value="">--Choose an option--</option>
          <option value="primary">Primary</option>
          <option value="secondary">Secondary</option>
          <option value="success">Success</option>
          <option value="danger">Danger</option>
        </select>
        <h2>You selected: {tipo}</h2>
        { tipo == "primary" && 
        <p style={{color: 'blue'}}>This is a primary color.</p>
         }
    </>
)
}
export default FavoriteColor;
    