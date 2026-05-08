import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Login(props) {
  const users = props.users;
  const [unameinput, setUnameinput] = useState("");
  const [upassinput, setUpassinput] = useState("");
  const [reguser, setReguser] = useState(true);
  const navigate = useNavigate();

  const handleUinput = (event) => {
    setUnameinput(event.target.value);
  };
  const handlePinput = (event) => {
    setUpassinput(event.target.value);
  };

  const CheckUser = () => {
    var userfound = false;
    users.forEach((item) => {
      if (item.username === unameinput && item.password === upassinput) {
        userfound = true;
        console.log("login successfully");
        navigate("/landing", { state: { user: unameinput } });
      }
    });
    if (userfound == false) {
      console.log("Login failed");
      setReguser(false);
    }
  };

  return (
    <>
      <div className="bg-black p-10 h-dvh">
        <div className="bg-[#EFEFEF] p-10 border rounded-md">
          <h1 className="text-3xl font-medium">Hey Hii</h1>
          {reguser ? (
            <p>I help you manage your activities after you login :)</p>
          ) : (
            <p className="text-red-500">Please Sign Up Before you Login</p>
          )}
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
            <button
              className="bg-[#8272DA] w-24 p-1 rounded-md"
              onClick={CheckUser}
            >
              Login
            </button>
            <p>
              Don't have an account?
              <Link to={"/signup"} className="underline">
                SignUp
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
export default Login;
