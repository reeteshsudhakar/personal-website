"use client";

import { useEffect, useState } from "react";

const name = "Reetesh";

export function Greeting() {
    const [text, setText] = useState(name);

    useEffect(() => {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let timer: number;

        function start() {
            window.clearTimeout(timer);
            setText(name);
            if (reducedMotion.matches || document.hidden) return;

            let length = name.length;
            let deleting = true;
            function tick() {
                length += deleting ? -1 : 1;
                setText(name.slice(0, length));
                if (length === 3) deleting = false;
                if (length === name.length) deleting = true;
                const delay = length === name.length ? 3600 : length === 3 ? 2200 : deleting ? 85 : 150;
                timer = window.setTimeout(tick, delay);
            }
            timer = window.setTimeout(tick, 3600);
        }

        start();
        reducedMotion.addEventListener("change", start);
        document.addEventListener("visibilitychange", start);
        return () => {
            window.clearTimeout(timer);
            reducedMotion.removeEventListener("change", start);
            document.removeEventListener("visibilitychange", start);
        };
    }, []);

    return (
        <h1 className="arrive text-[17vw] leading-[0.92] font-medium tracking-[-0.075em] sm:text-[min(9.3vw,10rem)]">
            Hi, I’m <span className="sr-only">Reetesh.</span>
            <span
                aria-hidden="true"
                className="block whitespace-nowrap font-serif text-[#d1e6ce] italic tracking-[-0.065em]"
            >
                {text}.
            </span>
        </h1>
    );
}
