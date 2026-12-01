import style from './layout.module.css';
import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <section className={style.title}>
          <h1>Sistema Acadêmico</h1>
        </section>

        {children}
      </body>
    </html>
  );
}
