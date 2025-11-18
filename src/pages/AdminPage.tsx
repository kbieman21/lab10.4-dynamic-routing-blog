import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

function AdminPage(){
    const {isAuthenticated} = useContext(AuthContext);

    const navigate = useNavigate(); //this is a hook

    useEffect(() => {
        if(isAuthenticated === false){
        
        navigate("/login");
    }
    }, [isAuthenticated, navigate])
    
    return(
        <main>
            <h1>Welcome to my Admin Page. </h1>
             <div className="mb-5 mt-15">
               
              </div>

        </main>
    )
}

export default AdminPage;