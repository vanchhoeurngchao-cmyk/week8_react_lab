import React from "react";
import { useState } from "react";

function App() {
  /* You will need to use a boolean state to manage the weather */
  const [isRaining , setIsRaining] = useState(true);

  function onSunClick() {
    // Complete this code when we click on Sunny Time
    setIsRaining(false);
  }

  function onRainClick() {
    // Complete this code when we click on Sunny Time
    setIsRaining(true);
  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
    if(isRaining === true){
      return <h1>Raining Time!</h1>
    }else{
      return <h1>Sunny TIme!</h1>
    }
  }

  function getBackgroundColor() {
    // This function manage the main class value, depending on the weather
    if(isRaining === true){
      return "rainy";
    }else{
      return "sunny";
    }
  }

  return (
    <main className={getBackgroundColor()}>
      {getTitle()}
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;
