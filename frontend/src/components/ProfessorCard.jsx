import '../app/globals.css';
export default function ProfessorCard({professor}){
    return(
        <article className={"card"}>
            <h2>{professor.nome}</h2>

            <p>
                <strong>Área:</strong> {professor.area}
            </p>
        </article>
    );
}