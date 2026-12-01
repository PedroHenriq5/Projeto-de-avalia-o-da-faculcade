import Link from 'next/link';
import Style from './page.module.css';

export default function Page() {
  return (
    <section className={Style.containerCards}>
      <Link className={`${Style.card} ${Style.alunos}`} href="/alunos">
        <h2>Alunos</h2>
        <p>Visualizar</p>
      </Link>

      <Link className={`${Style.card} ${Style.cursos}`} href="/cursos">
        <h2>Cursos</h2>
        <p>Visualizar</p>
      </Link>

      <Link className={`${Style.card} ${Style.professores}`} href="/professores">
        <h2>Professores</h2>
        <p>Visualizar</p>
      </Link>
    </section>
  );
}
