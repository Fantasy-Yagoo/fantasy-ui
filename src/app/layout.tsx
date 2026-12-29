import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Noto_Sans_KR } from "next/font/google";
import { DEFAULT_TEAM, TEAMS, TEAM_STORAGE_KEY } from "@/lib/teams";
import { Providers } from "./providers";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-noto-sans-kr",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
});

const APP_NAME = "Fantasy Yagoo";

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: { default: APP_NAME, template: `%s | ${APP_NAME}` },
  description: "KBO 판타지 야구",
  appleWebApp: { capable: true, title: APP_NAME, statusBarStyle: "default" },
  formatDetection: { telephone: false },
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
};

// Applies the saved team before first paint, so the theme does not flash.
const teamScript = `try{var t=JSON.parse(localStorage.getItem(${JSON.stringify(TEAM_STORAGE_KEY)})).state.team;if(${JSON.stringify(TEAMS.map((team) => team.id))}.includes(t))document.documentElement.dataset.team=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      data-team={DEFAULT_TEAM}
      className={`${notoSansKr.variable} ${bebasNeue.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: teamScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
