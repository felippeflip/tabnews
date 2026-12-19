import "./globals.css";

export const metadata = {
  title: "Apoie via PIX",
  description: "Contribua via PIX para apoiar este trabalho.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
