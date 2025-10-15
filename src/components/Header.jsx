import { useState } from "react";
import {HiBars3} from "react-icons/hi2"
import { useLocation } from "react-router-dom";
import { NAV_ITEMS, isPathActive} from "../utils/navigation";
import { NavLink } from "react-router-dom";

export default function Header(){
    const location = useLocation();
    const [isMenuOpen,setIsMenuOpen] = useState(false);
    const isNavItemActive = (path) => isPathActive(location.pathname,path);
    return(
        <header className="navbar bg-base-100 shadow-lg">
            <div className={`navbar-start dropdown dropdown-bottom ${isMenuOpen && "dropdown-open" : ""}`}>
                <div className="">
                    
                </div>

            </div>
        </header>
    );
}