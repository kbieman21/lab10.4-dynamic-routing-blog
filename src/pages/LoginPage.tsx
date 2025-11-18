//import context
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function LoginPage() {
  //read the context (login)
  const { login } = useContext(AuthContext);

  //   const handleLogin = () => {
  //     // call the login function from authContext
  //     login();
  // };
  return (
    <main>
      <div className="">
        <form action="">
          <label htmlFor="">Username</label>
          <input type="text" placeholder="Username" />
          <label htmlFor="">Password</label>
          <input type="text" placeholder="Password" />
        </form>
        <button onClick={login} className="border rounded-lg p-1 px-3 bg-blue-200">Login</button>
      </div>
    </main>
  );
}

export default LoginPage;
