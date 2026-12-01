
"use client";

import { useState, useEffect } from "react";
import CursoCard from "../../components/CursoCard";
import "../globals.css";

export default function Page() {
    const [cursos, setCursos] = useState([]);

    useEffect(() => {
        async function buscarCurso() {
            try {
                const resposta = await fetch("http://localhost:3001/cursos");

                if (!resposta.ok) {
                    throw new Error("Erro na busca dos cursos");
                }

                const data = await resposta.json();

                setCursos(data);
            }
            catch (error) {
                console.error(error);
            }
        }

        buscarCurso();
    }, []);

    return (
        <main className="container">
            <header className="header">
                <h1>Lista de cursos</h1>
                <p>Confira os cursos cadastrados no sistema.</p>
            </header>

            <section className="lista">
                {cursos.map((curso) => (
                    <CursoCard
                        key={curso.id}
                        curso={curso}
                    />
                ))}
            </section>
        </main>
    );
}
