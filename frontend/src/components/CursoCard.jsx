import '../app/globals.css';
export default function CursoCard({ curso }) {
  return (
    <article className={"card"}>
      <h2>{curso.nome}</h2>

      <p>
        <strong>Duração:</strong> {curso.duracao} anos
      </p>
    </article>
  );
}
