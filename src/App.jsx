import React from "react";
import "./App.css";
import PersonCard from "./components/PersonCard";
import Button from "./components/Button";
import GreetingMessage from "./components/GreetingMessage";
import './App.css'

function App() {
  function handleClickPrimary() {
    console.log("Primary Button Clicked!");
  }
  function handleClickSecondary() {
    console.log("Secondary Button Was Pressed!");
  }

  return (
    <div>
      
      <h1>Components Practice</h1>
      <div className="section-card"> 
        <h2>People Information</h2>
        <div className="person-list"> 
      <PersonCard name="Patty Pumpkin" age={30} occupation="Pumkin Picker" />
      <PersonCard name="Gooley Gobblin" age={100} occupation="Night Watcher" />
      <PersonCard name="Victoria Vamper" age={25} occupation="Blood Sucker" />
      </div>
      </div>
 <div className="button-group"> 
        <h2>Interactive Buttons</h2>
        
      <Button text="Click Me First!" onClick={handleClickPrimary} />
      <Button text="Press Me Second!" onClick={handleClickSecondary} />
      <Button text="Just a Button" onClick={() => console.log("Inline button clicked!")} />
      </div>
    
      
      <div className="message-card"> 
      <h2>Daily Message</h2>
      <GreetingMessage message="Happy Halloweenie!" />
      <GreetingMessage message="Have A Spooktakular Day!" />
</div>
    </div>
  )
}

export default App
