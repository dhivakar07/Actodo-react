import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import { useState } from "react";
import Landing from "./pages/Landing";
function App() {
  const [users, setusres] = useState([
    {
      username: "Dhivakar",
      password: "123",
    },
  ]);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/landing" element={<Landing />}></Route>
          <Route
            path="/"
            element={<Login users={users} setusers={setusres} />}
          ></Route>
          <Route
            path="/signup"
            element={<SignUp users={users} setusers={setusres} />}
          ></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
