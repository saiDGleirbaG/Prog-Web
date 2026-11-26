'use client'

import Image from "next/image";
import { useState } from "react";
import Darkmode from "./DarkMode";

export default function Navbar() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <>
            <nav id="navbar-top">
                <button id="menu-button" type="button" onClick={() => setIsSidebarOpen((isOpen) => !isOpen)} >
                    <Image src="/menu_button.png" width={50} height={50} alt="Menu" />
                </button>
                <input type="search"/>
                <Image id="user-icon" src="/user_icon.png" width={50} height={50} alt="Perfil" loading="eager" />
            </nav>

            <nav id="navbar-lateral" className={isSidebarOpen ? "open" : ""}>
                <div className="darkmode-control">
                    <Darkmode />
                </div>
            </nav>
        </>
    );
}