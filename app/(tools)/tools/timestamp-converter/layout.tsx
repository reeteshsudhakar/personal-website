import { socialPreview } from "@/lib/social-preview";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Timestamp Converter | Dev Tools",
    description:
        "Convert between epoch timestamps (seconds, milliseconds, microseconds, nanoseconds) and human-readable date/time in UTC and local timezone.",
    ...socialPreview("timestamp-converter", {
        title: "Timestamp Converter | Dev Tools",
        description:
            "Convert between epoch timestamps and human-readable date/time. Supports multiple precision levels.",
        type: "website",
    }),
};

export default function TimestampConverterLayout({ children }: { children: React.ReactNode }) {
    return children;
}
