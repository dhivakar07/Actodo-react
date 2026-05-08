import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
function SignUp(props) {
  const users = props.users;
  const setusers = props.setusers;
  const [unameinput, setUnameinput] = useState("");
  const [upassinput, setUpassinput] = useState("");
  const navigate = useNavigate();

  const handleUinput = (event) => {
    setUnameinput(event.target.value);
  };
  const handlePinput = (event) => {
    setUpassinput(event.target.value);
  };
  const addUser = () => {
    setusers([...users, { username: unameinput, password: upassinput }]);
    navigate("/");
  };
  return (
    <>
      <div className="bg-black p-10 h-dvh">
        <div className="bg-[#EFEFEF] p-10 border rounded-md">
          <h1 className="text-3xl font-medium">Hey Hii</h1>
          <p>Sign Up here :)</p>
          <div className="flex flex-col gap-2 my-2">
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="Username"
              onChange={handleUinput}
            />
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="Password"
              onChange={handlePinput}
            />
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="Confirm password"
            />
            <button
              className="bg-[#FCA201] w-24 p-1 rounded-md"
              onClick={addUser}
            >
              Sign Up
            </button>
            <p>
              Already have an account?
              <Link to={"/"} className="underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
export default SignUp;
