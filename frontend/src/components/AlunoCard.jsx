import '../app/globals.css';
export default function AlunoCard({ aluno }) {
  return (
    <article className={"card"}>
      <h2>{aluno.nome}</h2>

      <p>
        <strong>Curso:</strong> {aluno.curso}
      </p>
    </article>
  );
}
