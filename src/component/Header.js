import {LOGO_URL} from "../utils/constants"


const Header = () => {
   return (
   <div className="header">
    <div className="logo">
        <img src={LOGO_URL} alt="react logo" className="logo-img"/>
    </div>
    <div className="nav-items">
        <ul>
            <li>Home</li>
            <li>About</li>
            <li>Cart</li>
            <li>Contact</li>
        </ul>
    </div>
   </div>
   )
}

export default Header