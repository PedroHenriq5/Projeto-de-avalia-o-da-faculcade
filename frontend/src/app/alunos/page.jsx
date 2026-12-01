
"use client";

import { useState, useEffect } from "react";
import AlunoCard from "../../components/AlunoCard";
import "../globals.css";

export default function PageAlunos() {
    const [alunos, setAlunos] = useState([]);

    useEffect(() => {
        async function buscarAlunos() {
            try {
                const resposta = await fetch("http://localhost:3001/alunos");

                if (!resposta.ok) {
                    throw new Error("Erro na busca dos alunos");
                }

                const dados = await resposta.json();

                setAlunos(dados);
            } catch (error) {
                console.error(error);
            }
        }

        buscarAlunos();
    }, []);

    return (
        <main className="container">
            <header className="header">
                <h1>Lista de alunos</h1>
                <p>Confira os alunos cadastrados no sistema.</p>
            </header>

            <section className="lista">
                {alunos.map((aluno) => (
                    <AlunoCard
                        key={aluno.id}
                        aluno={aluno}
                    />
                ))}
            </section>
        </main>
    );
}
