import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, logout } = useContext(AuthContext);

  return (
    <nav className="flex flex-row justify-between">
      <div>
        <Link to="/">Home</Link> {" "}
        {/* <Link to="/blog">Blog</Link> */}
      </div>

      <div>
        {isAuthenticated === false ? (
          <Link to="/login">Login</Link>
        ) : (
          <>
            <button onClick={() => logout()}>Log out</button>
            <Link to="/admin">Admin Page</Link>
             {/* <button onClick={() => navigate('/admin')} className="border rounded-lg p-1 px-3 bg-blue-200 mx-3 mb-5">Now you can explore admin page</button> */}
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;