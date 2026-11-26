'use client'

import { useEffect, useState } from "react";

export default function Darkmode() {
    const [darkmode, setDarkmode] = useState(false);

    useEffect(() => {
        document.documentElement.dataset.theme = darkmode ? "dark" : "light";
    }, [darkmode]);

    return (
        <label htmlFor="darkmode_cb">Modo escuro
            <input id="darkmode_cb" type="checkbox" checked={darkmode} onChange={(event) => setDarkmode(event.target.checked)} />
        </label>
    );
}   