import { useState, createContext, useContext } from 'react';
const MiContexto = createContext();


function Component1() {
  const [user, setUser] = useState("Linus");


  return (
    <MiContexto.Provider value={user}>
      <h1>Componente 1 {`Hello ${user}!`}</h1>
      <button onClick={() => setUser("Steve")}>
        Change User
      </button>
      <Component2 />
    </MiContexto.Provider>
  );
}


function Component2() {
  return (
    <>
      <h1>Component 2</h1>
      <Component3 />
    </>
  );
}
function Component3() {
  return (
    <>
      <h1>Component 3</h1>
      <Component4 />
    </>
  );
}


function Component4() {
  const user = useContext(MiContexto);


  return (
    <>
      <h1>Component 4</h1>
      <h2>{`Hello ${user} again!`}</h2>
    </>
  );
}
export default Component1;