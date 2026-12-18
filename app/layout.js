import "./globals.css";

export const metadata = {
  title: "TabNews - Em Construção",
};

export const viewport = {
  themeColor: "#0d1117",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
