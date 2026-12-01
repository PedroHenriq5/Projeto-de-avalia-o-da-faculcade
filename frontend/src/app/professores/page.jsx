
"use client";

import { useState, useEffect } from "react";
import ProfessorCard from "../../components/ProfessorCard";
import "../globals.css";

export default function Page() {
    const [professores, setProfessores] = useState([]);

    useEffect(() => {
        async function buscarProfessor() {
            try {
                const resposta = await fetch("http://localhost:3001/professores");

                if (!resposta.ok) {
                    throw new Error("Erro na busca dos professores");
                }

                const data = await resposta.json();

                setProfessores(data);
            }
            catch (error) {
                console.error(error);
            }
        }

        buscarProfessor();
    }, []);

    return (
        <main className="container">
            <header className="header">
                <h1>Lista de Professores</h1>
                <p>Confira os professores cadastrados no sistema.</p>
            </header>

            <section className="lista">
                {professores.map((professor) => (
                    <ProfessorCard
                        key={professor.id}
                        professor={professor}
                    />
                ))}
            </section>
        </main>
    );
}
