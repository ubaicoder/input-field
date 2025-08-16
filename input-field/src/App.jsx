import React, { useState } from "react";
import InputField from "./Components/InputField";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleClick = () => {
    if (!email || !password) {
      alert("Please fill in all fields.");
    } else {
      alert(`Email: ${email}\nPassword: ${password}`);
    }
  };

  return (
    <div className="container mt-4 shadow-lg">
      <h2 className="text-center fw-bold">Login</h2>

      <InputField
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        helperText="We'll never share your email."
      />

      <InputField
        label="Password"
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        invalid={!password}
        errorMessage="Password is required"
        clearable
      />

      <button className="btn btn-primary mt-3 mb-3" onClick={handleClick}>
        Submit
      </button>
    </div>
  );
}

export default App;
