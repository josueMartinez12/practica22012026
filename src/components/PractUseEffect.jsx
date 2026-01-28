import { useState, useEffect } from 'react';
function Timer() {
  const [count, setCount] = useState(0);
const [tipo, setTipo] = useState(0);
  useEffect(() => {
   setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);
  },[tipo]);
  return(
  <>
   <h1>I've rendered {count} times!</h1>
   <button onClick={() => setTipo(tipo + 1)}>
     Change tipo
   </button>
  </>);
}
export default Timer;
