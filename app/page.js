import CopyPixButton from "./copy-pix-button";

const PIX_KEY = "338.571.168-11";

export default function HomePage() {
  return (
    <main>
      <span className="badge">Contribuição via PIX</span>
      <h1>Apoie este trabalho</h1>
      <p>
        Se este conteúdo ou projeto ajudou você de alguma forma, considere fazer
        uma contribuição de qualquer valor via PIX. Muito obrigado pelo apoio!
      </p>

      <div className="pix-box">
        <span className="pix-label">Chave PIX (CPF)</span>
        <div className="pix-key">{PIX_KEY}</div>
      </div>

      <CopyPixButton pixKey={PIX_KEY} />

      <footer>Qualquer valor faz diferença. Obrigado!</footer>
    </main>
  );
}
