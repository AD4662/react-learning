import { AuthContext } from "./AuthContext";
import { useContext } from "react";

export default function Profile() {
  const {user} = useContext(AuthContext); 

  return (
    <>
      <h1>Profile Page</h1>
      <h3>{user ? <>Name: {user.name}</> : <>Name:</>}</h3>
      <h3>{user ? <>Email: {user.email}</> : <>Email:</>}</h3>    </>
  ); 
}