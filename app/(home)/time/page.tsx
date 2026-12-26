import type { Metadata } from "next";
import TimeView from "./time-view";

export const metadata: Metadata = {
    title: "Time",
    description: "The current time around the world, with the date and lunar phase.",
};

export default function Page() {
    return <TimeView />;
}
