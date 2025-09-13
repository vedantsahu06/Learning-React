import { useState } from 'react';
import './App.css';
import Button from "./component/button";

function App() {
  const[color, setColor] = useState("green");

  
  return (
    <>
      <div style={{ backgroundColor: color }}>
        <div className='container' >
        <Button text="Red" onClick={() => setColor("red")} />
        <Button text="Green" onClick={() => setColor("Green")} />
        <Button text="Black" onClick={() => setColor("black")} />
        <Button text="Blue" onClick={() => setColor("blue")} />
        <Button text="White" onClick={() => setColor("white")} />
        <Button text="Purple" onClick={() => setColor("purple")} />
        </div>
      </div>
    </>
  );
}

export default App;