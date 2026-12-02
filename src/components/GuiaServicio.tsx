/** Texto explicativo de una página: título y uno o dos párrafos, en una medida cómoda de lectura. */
export function GuiaServicio({ id, titulo, parrafos }: { id: string; titulo: string; parrafos: string[] }) {
  return (
    <section className="seccion guia" aria-labelledby={id}>
      <div className="container guia__rejilla">
        <h2 id={id} className="guia__titulo">{titulo}</h2>
        <div className="guia__texto">
          {parrafos.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
