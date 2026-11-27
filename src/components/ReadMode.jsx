'use client'

import { useEffect, useState } from "react";

export default function ReadMode() {
    const [readMode, setReadMode] = useState(false);

    useEffect(() => {
        document.documentElement.dataset.readMode = readMode ? "warm" : "normal";
    }, [readMode]);

    return (
        <label htmlFor="readmode_cb">Modo leitura
            <input id="readmode_cb" type="checkbox" checked={readMode} onChange={(event) => setReadMode(event.target.checked)} />
        </label>
    );
}
