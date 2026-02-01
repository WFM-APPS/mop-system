import "./globals.css";
import AnimatedBg from "../components/AnimatedBg";

export const metadata = {
  title: "Sistema",
  description: "Dashboard do sistema",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        <AnimatedBg />
        {children}
      </body>
    </html>
  );
}
