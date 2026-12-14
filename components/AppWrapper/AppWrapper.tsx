"use client";

import { usePathname } from "next/navigation";
import { PortfolioNav } from "@/components/NavbarSections/NavbarSections";
import { Toaster } from "@/components/ui/sonner";

export function AppWrapper({ children }: React.PropsWithChildren) {
    const path = usePathname();
    const tools = path === "/tools" || path.startsWith("/tools/");
    return (
        <>
            <Toaster position="bottom-center" />
            {!tools && <PortfolioNav path={path} />}
            <main className={tools ? "min-h-screen" : "portfolio"}>{children}</main>
        </>
    );
}
export default AppWrapper;
