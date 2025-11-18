import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


function HomePage() {
 
  const {isAuthenticated, login} = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="mb-15 mt-15">Welcome to my Blog!!</h1>
      <div className="mb-5">
        <Link to="/blog" className="border rounded-lg p-1 px-3 bg-blue-200 mx-3 mb-5">Click here to see my blog lists</Link>
        
      </div>

    {
        !isAuthenticated ? (<div>
            <button onClick={() => navigate('/login')}>Login to go to Admin</button>
        </div>) :(<div><h2>You are logged in</h2>
            {/* <button onClick={() => navigate('/admin')} className="border rounded-lg p-1 px-3 bg-blue-200 mx-3 mb-5">Now you can explore admin page</button> */}
        </div>)
    }



      
    </div>
  );
}

export default HomePage;
