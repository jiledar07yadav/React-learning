import { useState } from "react"
import { Link } from "react-router-dom";
import {LOGO_URL} from "../utils/constants";



const Header = () => {
    const [toggleText, setToggleText] = useState(false);
   const toggle = () =>{
     setToggleText(!toggleText);
   }
   return (
   <div className="header">
    <div className="logo">
        <img src={LOGO_URL} alt="react logo" className="logo-img"/>
    </div>
    <div className="nav-items">
        <ul>
            <li> <Link to="/">Home</Link> </li>
            <li><Link to="/About">About</Link></li>
            <li > <Link to="/Cart">Cart</Link></li>
             <li > <Link to="/Resmenu">ResMenu</Link></li>
            <li onClick={toggle}>{toggleText? "login" : "logout"}</li>
        </ul>
    </div>
   </div>
   )
}

export default Header