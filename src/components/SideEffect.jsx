import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0); 

  useEffect(() => {
    console.log("Counter Mounted");

    return () => {
      console.log("Counter Unmounted");
    }
    
  }, [])
  useEffect(() => {
    console.log("Counter Updated"); 
    
  }, [count])

  
  return (
    <button onClick={() => setCount(count + 1)}>{count}</button>
  ); 
}

function EventListener() {
  const [x, setX] = useState(0); 

  useEffect(() => {
    window.addEventListener("mousemove", (e) => {
      setX(e.clientX); 
    })
  }, [])
  return (
    <>
      <p>x value: {x}</p>
    </>
  ); 
}

export default function SideEffect() {
  const [showCount, setShowCount] = useState(false);  

  return (
    <div>
      <button onClick={() => {
        setShowCount(!showCount); 
      }}>Click Me</button>
      <div></div>
      <br />
      {showCount && <Counter />}
      
    </div>
  );  
}