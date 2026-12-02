export function PaginaLegal({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="cabeza legal" aria-labelledby="legal-titulo">
      <div className="container legal__rejilla">
        <h1 id="legal-titulo">{titulo}</h1>
        <div className="legal__texto">{children}</div>
      </div>
    </section>
  );
}
