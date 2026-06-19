import SignUpForm from "./components/SignUpForm";
import HomePage from "./components/HomePage";
import { Route, Routes, Link } from "react-router-dom";  
import Profile from "./components/Profile";
import NavBar from "./components/NavBar";
import { AuthContext } from "./components/AuthContext";
import { useState } from "react";
import SideEffect from "./components/SideEffect";

function App() {
  const [user, setUser] = useState({name: "", email: "", isAuth: false}); 

  function login(uName, uEmail) {
    setUser({name: uName, email: uEmail, isAuth: true})
  }

  function logout() {
    setUser({name: "", email: "", isAuth: false})
  }

  return (
    <>

      <AuthContext.Provider value={ {user, login, logout} }>
      <NavBar /> 
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/signup" element={<SignUpForm />} />
          <Route path="/sideeffect" element={<SideEffect />} /> 
          <Route path="*" element={<h1>404 NOT FOUND</h1>} /> 
        </Routes>      
      </AuthContext.Provider>
    </>
  )
}

export default App;