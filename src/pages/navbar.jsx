import { Link, NavLink } from "react-router-dom";
import DiaryContextPage from "../diaryContextFolder/diaryContextComponent.jsx";
import {diaryContext} from "../diaryContextFolder/diaryContextComponent.jsx";
import { useContext } from "react";
import "./navbar.css"
function Navbar(){
    const{theme,setTheme,handleTheme}=useContext(diaryContext)
    return(
        <div className={theme === "dark" ? "navbar-bar navbar-dark" : "navbar-bar navbar-light"}>
            <NavLink className="navbar-brand" style={{textDecoration:"none"}} to="/">Digital Diary</NavLink>
            <NavLink to="/" className="navbar-home-btn" style={{textDecoration:"none"}}>Home</NavLink>
            <NavLink to="/about" className="navbar-about-btn" style={{textDecoration:"none"}}>About</NavLink>
            <button className="navbar-theme-btn" onClick={handleTheme}>{theme==="light"?"🌜Dark" : "☀️Light"}</button>
        </div>
    )
}
export default Navbar;