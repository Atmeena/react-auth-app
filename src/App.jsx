import React, { useState } from "react";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import "./App.css";

/**
 * App Component
 * Controls switching between Login and Signup pages
 * This keeps the code clean and modular (as per assignment requirement)
 */
function App() {
  // State to toggle between Login and Signup
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="app-container">
      {isLogin ? (
        <Login switchToSignup={() => setIsLogin(false)} />
      ) : (
        <Signup switchToLogin={() => setIsLogin(true)} />
      )}
    </div>
  );
}

export default App;