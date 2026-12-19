"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyPixButton({ pixKey }) {
  const [feedback, setFeedback] = useState("");
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function showFeedback(message) {
    setFeedback(message);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setFeedback(""), 3000);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(pixKey);
      showFeedback("Chave PIX copiada!");
    } catch {
      showFeedback(
        "Não foi possível copiar automaticamente. Selecione a chave acima."
      );
    }
  }

  return (
    <>
      <button type="button" onClick={handleCopy}>
        Copiar chave PIX
      </button>
      <div className="feedback" role="status" aria-live="polite">
        {feedback}
      </div>
    </>
  );
}
