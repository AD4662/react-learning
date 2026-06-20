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

    const handleMove = (e) => {
      setX(e.clientX); 
    }
    window.addEventListener("mousemove", handleMove);

    // cleanup runs on unmount or dependence changes
    return () => {
      window.addEventListener("mousemove", handleMove);
    }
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
      <EventListener /> 
    </div>
  );  
}