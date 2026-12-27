const DAY = 86400000;
const LUNATION = 29.530588853;
// shortcut: mean lunar cycle can drift by several hours, use an ephemeris for precise phase times.
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

export function moonPhase(date: Date) {
    const age = ((((date.getTime() - NEW_MOON) / DAY) % LUNATION) + LUNATION) % LUNATION;
    const fraction = age / LUNATION;
    const names = [
        "New moon",
        "Waxing crescent",
        "First quarter",
        "Waxing gibbous",
        "Full moon",
        "Waning gibbous",
        "Last quarter",
        "Waning crescent",
    ];
    return {
        age,
        fraction,
        name: names[Math.round(fraction * 8) % 8],
        illumination: (1 - Math.cos(2 * Math.PI * fraction)) / 2,
    };
}
