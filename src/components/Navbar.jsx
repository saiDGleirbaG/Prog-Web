'use client'

import Image from "next/image";
import { useState } from "react";
import Darkmode from "./DarkMode";
import ReadMode from "./ReadMode";
import Link from "next/link";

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
                <div>
                    <p><Link href="/">Home</Link></p>
                    <p><Link href="/vocaloidPage">Vocaloid</Link></p>
                    <p><Link href="/genshinPage">Genshin Impact</Link></p>
                </div>
                <div className="darkmode-control">
                    <Darkmode />
                    <ReadMode />
                </div>
            </nav>
        </>
    );
}