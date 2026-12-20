import "./globals.css";

export const metadata = {
  title: "TabNews — Em Construção",
  description:
    "Estamos neste exato momento reconstruindo o Tabnews, um lugar na internet para quem trabalha com tecnologia e precisa resumir conteúdos com valor concreto",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
