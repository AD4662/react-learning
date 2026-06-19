import { Link } from "react-router-dom"; 
import { AuthContext } from "./AuthContext";
import { useContext } from "react";

export default function NavBar() {
  const {user, logout} = useContext(AuthContext); 
  
  const handleClick = () => {
    logout();
  }

  return (
    <nav style={{marginBottom: 10, padding: 10, display: "flex", justifyContent: "space-around", backgroundColor: "#003049"}}>
      <Link style={{color: "white", textDecoration: "none"}} to="/">Home Page</Link>
      <Link style={{color: "white", textDecoration: "none"}} to="/profile">Profile</Link>
      <Link style={{color: "white", textDecoration: "none"}} to="/sideeffect">UseEffect Hook</Link>
      {!user.isAuth ? <Link style={{color: "white", textDecoration: "none"}} to="/signup">Sign Up</Link> : <Link onClick={handleClick} style={{color: "white", textDecoration: "none"}} to="/signup">Sign Out</Link>}
    </nav>
  ) 
}