import ConfettiCelebration from "./confetti-celebration";

export const dynamic = "force-dynamic";

const TABNEWS_API_URL =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";

async function getPublishedContentsCount() {
  try {
    const response = await fetch(TABNEWS_API_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return null;
    }

    const totalRows = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(totalRows) ? totalRows : null;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const totalContents = await getPublishedContentsCount();
  const formattedTotal =
    totalContents !== null
      ? new Intl.NumberFormat("pt-BR").format(totalContents)
      : null;

  return (
    <>
      <ConfettiCelebration />
      <main>
        <span className="badge">Em Construção</span>
        <h1>TabNews</h1>
        <p>
          Estamos neste exato momento reconstruindo o Tabnews, um lugar na
          internet para quem trabalha com tecnologia e precisa resumir conteúdos
          com valor concreto
        </p>

        <section className="stats-box" aria-label="Estatísticas do TabNews">
          <span className="stats-label">Conteúdos publicados no TabNews</span>
          <strong className="stats-value">
            {formattedTotal ?? "Indisponível no momento"}
          </strong>
        </section>

        <a
          className="cta"
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
        >
          Acessar o site oficial do TabNews
        </a>
      </main>
    </>
  );
}
