import React from "react";
import { useState } from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [valueA, setValueA] = useState(0);
  const [valueB, setValueB] = useState(0);
  const [total, setTotal] = useState(0); 

  /* You will need some function to handle the key pressed and button events */
  function onA(e){
    setValueA(e.target.value);
  }
  function onB(e){
    setValueB(e.target.value);
  }
  function result(){
    if(isNaN(valueA) || isNaN(valueB)){
      setTotal("A and B shall be number!");
    }else{
      setTotal(Number(valueA) + Number(valueB));
    }
  }
  function isError(){
    return 
  }
  

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input value={total} className={typeof total === "string" ? "error" : ""} disabled />
      <button onClick={result}>Compute</button>
    </main>
  );
}

export default App;
