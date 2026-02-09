import "./globals.css";
import "./darkmode.css";
import { AppProvider } from "@/context/AppContext";
import { SearchProvider } from "@/context/SearchContext";
import Navbar from "@/components/shared/NavBar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
        <AppProvider>
          <SearchProvider>
            <Navbar />
            <main>{children}</main>
          </SearchProvider>
        </AppProvider>
      </body>
    </html>
  );
}
