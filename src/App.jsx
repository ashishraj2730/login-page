import React, { useState } from "react";

function App() {
  const [page, setPage] = useState("register");
  const [form, setForm] = useState({
    name: "",
    roll: "",
    email: "",
    password: "",
  });
  const [login, setLogin] = useState({
    email: "",
    password: "",
  });
  const [user, setUser] = useState(null);

  const handleRegisterChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLoginChange = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
  };

  const register = () => {
    localStorage.setItem("user", JSON.stringify(form));
    alert("Registration Successful");
    setPage("login");
  };

  const loginUser = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.email === login.email &&
      storedUser.password === login.password
    ) {
      setUser(storedUser);
      setPage("success");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f6f8",
      }}
    >
      <div
        style={{
          padding: "30px",
          background: "#fff",
          borderRadius: "10px",
          width: "320px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        {page === "register" && (
          <>
            <h2>Register</h2>
            <input name="name" placeholder="Name" onChange={handleRegisterChange} /><br /><br />
            <input name="roll" placeholder="Roll Number" onChange={handleRegisterChange} /><br /><br />
            <input name="email" placeholder="Email" onChange={handleRegisterChange} /><br /><br />
            <input name="password" type="password" placeholder="Password" onChange={handleRegisterChange} /><br /><br />
            <button onClick={register}>Register</button>
          </>
        )}

        {page === "login" && (
          <>
            <h2>Login</h2>
            <input name="email" placeholder="Email" onChange={handleLoginChange} /><br /><br />
            <input name="password" type="password" placeholder="Password" onChange={handleLoginChange} /><br /><br />
            <button onClick={loginUser}>Login</button>
          </>
        )}

        {page === "success" && user && (
          <>
            <h2>Login Successful ✅</h2>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Roll Number:</strong> {user.roll}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
