"use client";

import { useEffect, useState } from "react";
import { IconWorldMap } from "@tabler/icons-react";
import { Check, ChevronsUpDown, Globe2, Moon } from "lucide-react";
import { Popover } from "radix-ui";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { moonPhase } from "./moon";
import { timeSample } from "./sync";

const cities = [
    ["Los Angeles", "America/Los_Angeles"],
    ["Chicago", "America/Chicago"],
    ["New York", "America/New_York"],
    ["London", "Europe/London"],
    ["Chennai", "Asia/Kolkata"],
    ["Singapore", "Asia/Singapore"],
    ["Tokyo", "Asia/Tokyo"],
    ["Sydney", "Australia/Sydney"],
];

function format(date: Date, zone: string, options: Intl.DateTimeFormatOptions) {
    return new Intl.DateTimeFormat("en-US", { ...options, timeZone: zone }).format(date);
}

export default function TimeView() {
    const [now, setNow] = useState<Date | null>(null);
    const [zone, setZone] = useState("UTC");
    const [zones, setZones] = useState<string[]>(["UTC"]);
    const [timezoneOpen, setTimezoneOpen] = useState(false);
    const [status, setStatus] = useState<"syncing" | "synced" | "offline">("syncing");

    useEffect(() => {
        let active = true;
        let sample: ReturnType<typeof timeSample> = null;
        let syncing = false;
        const controller = new AbortController();
        const sync = async () => {
            if (syncing) return;
            syncing = true;
            let best: ReturnType<typeof timeSample> = null;
            for (let i = 0; i < 3 && active; i++) {
                try {
                    const start = performance.now();
                    const response = await fetch(
                        `https://time.now/developer/api/time?timezone=UTC&sample=${Date.now()}-${i}`,
                        {
                            cache: "no-store",
                            signal: AbortSignal.any([controller.signal, AbortSignal.timeout(3000)]),
                        },
                    );
                    const data: { utc_datetime?: unknown } = await response.json();
                    const end = performance.now();
                    const candidate =
                        response.ok && typeof data.utc_datetime === "string"
                            ? timeSample(data.utc_datetime, start, end)
                            : null;
                    if (candidate && (!best || candidate.delay < best.delay)) best = candidate;
                } catch {
                    // The device clock is used if the time service cannot be reached.
                }
            }
            if (active) {
                sample = best;
                setStatus(best ? "synced" : "offline");
            }
            syncing = false;
        };
        const update = () => {
            const elapsed = sample ? performance.now() - sample.midpoint : 0;
            if (sample && (elapsed < 0 || elapsed > 600000)) {
                sample = null;
                setStatus("offline");
                void sync();
            }
            setNow(new Date(sample ? sample.time + elapsed : Date.now()));
        };
        const initial = window.setTimeout(() => {
            setZone(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
            setZones(["UTC", ...Intl.supportedValuesOf("timeZone")]);
            update();
            void sync();
        }, 0);
        const timer = window.setInterval(update, 100);
        const refresh = window.setInterval(() => void sync(), 300000);
        const onVisible = () => {
            if (document.visibilityState === "visible") {
                sample = null;
                setStatus("syncing");
                void sync();
            }
        };
        document.addEventListener("visibilitychange", onVisible);
        return () => {
            active = false;
            controller.abort();
            window.clearTimeout(initial);
            window.clearInterval(timer);
            window.clearInterval(refresh);
            document.removeEventListener("visibilitychange", onVisible);
        };
    }, []);

    const moon = now ? moonPhase(now) : null;
    const offset = now
        ? format(now, zone, { timeZoneName: "shortOffset" }).split(", ").pop()?.replace("GMT", "UTC")
        : "";
    const city = zone === "UTC" ? "Coordinated Universal Time" : zone.split("/").pop()?.replaceAll("_", " ");

    return (
        <div className="portfolio-page arrive !pb-3 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:!py-0">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-2">
                <div>
                    <p className="mb-2 font-mono text-xs tracking-[0.2em] text-primary uppercase">
                        A little time for yourself
                    </p>
                    <h1 className="font-display text-4xl font-semibold tracking-tight">
                        Set your watch. Watch paint dry. idk.
                    </h1>
                </div>
            </div>
            <div className="grid gap-5 pt-2 pb-4 lg:grid-cols-[1fr_22rem]">
                <section aria-label="Current time" className="flex flex-col justify-center">
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                        <span className="size-2 rounded-full bg-primary" /> {city}
                    </div>
                    <div
                        className="font-display text-[clamp(3.5rem,10vw,6.25rem)] leading-none font-medium tracking-[-0.07em] tabular-nums"
                        aria-label={
                            now
                                ? format(now, zone, {
                                      hour: "numeric",
                                      minute: "2-digit",
                                      second: "2-digit",
                                      hour12: true,
                                  })
                                : "Loading time"
                        }
                    >
                        {now
                            ? format(now, zone, {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  second: "2-digit",
                                  hourCycle: "h23",
                              })
                            : "--:--:--"}
                    </div>
                    <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <p className="text-lg font-medium sm:text-xl">
                            {now
                                ? format(now, zone, { weekday: "long", month: "long", day: "numeric", year: "numeric" })
                                : "Loading date…"}
                        </p>
                        <p className="font-mono text-xs text-muted-foreground">
                            {zone.replaceAll("_", " ")} · {offset}
                        </p>
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground" role="status">
                        {status === "synced"
                            ? "Synchronized with "
                            : status === "syncing"
                              ? "Synchronizing time with "
                              : "Sync unavailable · showing device time. Source: "}
                        <a className="underline underline-offset-2" href="https://time.now">
                            Time.Now
                        </a>
                        {status === "synced" ? " · network delay may affect accuracy" : ""}
                    </p>
                </section>
                <section className="rounded-2xl border bg-card p-3">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                        <Moon size={15} /> Moonphase
                    </div>
                    <div className="mt-1 flex items-center gap-4">
                        <svg viewBox="0 0 180 105" className="w-28 shrink-0" aria-hidden="true">
                            <defs>
                                <clipPath id="moon-window">
                                    <path d="M5 90 A85 85 0 0 1 175 90 Q148 57 120 90 Q90 57 60 90 Q32 57 5 90Z" />
                                </clipPath>
                            </defs>
                            <path
                                d="M5 90 A85 85 0 0 1 175 90 Q148 57 120 90 Q90 57 60 90 Q32 57 5 90Z"
                                fill="#152c3b"
                                stroke="#b29b71"
                                strokeWidth="2"
                            />
                            <g clipPath="url(#moon-window)">
                                <circle cx={moon ? -15 + moon.fraction * 210 : -15} cy="57" r="26" fill="#e7c987" />
                                <g fill="#eddfba" opacity=".75">
                                    <circle cx="30" cy="35" r="1.5" />
                                    <circle cx="76" cy="17" r="1" />
                                    <circle cx="130" cy="34" r="1.5" />
                                    <circle cx="155" cy="60" r="1" />
                                </g>
                            </g>
                        </svg>
                        <div>
                            <h2 className="font-display text-lg font-semibold">{moon?.name ?? "Loading…"}</h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {moon ? `${moon.age.toFixed(1)} days since new moon` : ""}
                            </p>
                            <p className="mt-1 font-mono text-xs text-muted-foreground">
                                {moon ? `${Math.round(moon.illumination * 100)}% illuminated` : ""}
                            </p>
                        </div>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        Approximate lunar age; actual new moon times vary.
                    </p>
                </section>
            </div>
            <div className="grid gap-5 border-t pt-4 lg:grid-cols-[1fr_22rem]">
                <section>
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                        <Globe2 size={15} /> Around the world
                    </div>
                    <div className="relative mt-2 overflow-hidden rounded-xl border bg-card p-2">
                        <IconWorldMap
                            aria-hidden
                            className="pointer-events-none absolute inset-0 m-auto h-full w-full text-primary opacity-[0.07]"
                            stroke={0.5}
                        />
                        <div className="relative grid grid-cols-2 gap-x-4 sm:grid-cols-4">
                            {cities.map(([name, cityZone]) => (
                                <button
                                    key={cityZone}
                                    type="button"
                                    onClick={() => setZone(cityZone)}
                                    className="rounded-md py-0.5 text-left hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
                                >
                                    <span className="block text-xs text-muted-foreground">{name}</span>
                                    <span className="font-mono text-sm font-medium tabular-nums">
                                        {now
                                            ? format(now, cityZone, {
                                                  hour: "numeric",
                                                  minute: "2-digit",
                                                  hour12: true,
                                              })
                                            : "--:--"}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
                <section>
                    <h2 className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                        Find a timezone
                    </h2>
                    <p className="mt-2 text-xs text-muted-foreground">
                        Search for a city or region, then select its timezone.
                    </p>
                    <Popover.Root open={timezoneOpen} onOpenChange={setTimezoneOpen}>
                        <Popover.Trigger asChild>
                            <Button
                                variant="outline"
                                role="combobox"
                                aria-expanded={timezoneOpen}
                                aria-label="Select timezone"
                                className="mt-3 w-full justify-between font-normal"
                            >
                                <span className="truncate">{zone.replaceAll("_", " ")}</span>
                                <ChevronsUpDown className="opacity-50" />
                            </Button>
                        </Popover.Trigger>
                        <Popover.Portal>
                            <Popover.Content
                                align="start"
                                sideOffset={4}
                                className="z-50 w-[var(--radix-popover-trigger-width)] overflow-hidden rounded-lg border bg-popover text-popover-foreground shadow-md"
                            >
                                <Command>
                                    <CommandInput placeholder="Search timezones..." aria-label="Search timezones" />
                                    <CommandList>
                                        <CommandEmpty>No timezone found.</CommandEmpty>
                                        {zones.map((item) => (
                                            <CommandItem
                                                key={item}
                                                value={item.replaceAll("_", " ")}
                                                onSelect={() => {
                                                    setZone(item);
                                                    setTimezoneOpen(false);
                                                }}
                                            >
                                                <Check className={item === zone ? "opacity-100" : "opacity-0"} />
                                                {item.replaceAll("_", " ")}
                                            </CommandItem>
                                        ))}
                                    </CommandList>
                                </Command>
                            </Popover.Content>
                        </Popover.Portal>
                    </Popover.Root>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                        My slightly unhealthy obsession with watches makes this handy for setting them.
                    </p>
                </section>
            </div>
        </div>
    );
}
