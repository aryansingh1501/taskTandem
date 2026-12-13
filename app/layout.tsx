import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "TaskTandem | The Right Peer for Every Task", description: "Learn with the right peer. Find student mentors for programming, projects, data science and more in Greater Noida.", metadataBase: new URL(process.env.APP_URL || "http://localhost:3000") };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }

