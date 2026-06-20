import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { useContext } from "react";


export default function HomePage() {
  const {user} = useContext(AuthContext); 

  const [showGreeting, setShowGreeting] = useState(false); 
  const [inputName, setInputName] = useState(""); 

  const messages = [
    {id: '23443&234', message: "TODAY IS THE GREAT DAY!!"},
    {id: '23443&235', message: "HOW ARE YOU DOING TODAY?"},
    {id: '23443&236', message: "THAT's A GREAT SITE"}
  ];

  const handleClick = () => {
    // if (!showGreeting) { 
    //   setShowGreeting(true)
    // } else {
    //   setShowGreeting(false)
    // }
    setShowGreeting(!showGreeting) 
  }

  const handleInputChange = (e) => {
    setInputName(e.target.value)   
  }
  return (
    <>
      {user.isAuth ? <h1>Welcome {user.name} 👋</h1> : <h1>Please Sign Up First </h1> }
      <h2>Version 7</h2>
      <h3>Version 8</h3>
      {/* <button onClick={handleClick}>Click ME</button>
      {showGreeting && <h1>Hello {name}</h1>} */}
      {/* handing input state change */} 
      {/* <div>
        <input type="text" placeholder="Name" onChange={handleInputChange} />
        <p>{inputName}</p>
      </div> */}


      {/* rendering list */} 
      {/* {
        messages.map(msg => {
          return <p key={msg.id}><strong>message: </strong>{msg.message}</p>
        })
      } */}
    </>
  );
}