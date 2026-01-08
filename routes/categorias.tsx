import Layout from "../components/Layout.tsx";
import Categorias from "../islands/Categorias.tsx";
import { notas } from "../Types.ts";

export default function CategoriasPage() {
    if (notas.length === 0) {
        return (
            <Layout>
                <div>
                    <h1>No hay notas todavía</h1>
                    <img src="/images/bloc_triste.jpg" alt="No hay notas" />
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <h1>Gráfico de Notas por Categoría</h1>
            {/*<h2>{notes.value.map((nota) => (<line>{nota.category} </line>))}</h2>*/}
            <Categorias/>
        </Layout>
    );
}
