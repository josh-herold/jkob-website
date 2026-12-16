import { ViewTransition } from "react";

export default function Template({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <ViewTransition name="route-content" share="auto" enter="auto" default="none">
            {children}
        </ViewTransition>
    );
}
