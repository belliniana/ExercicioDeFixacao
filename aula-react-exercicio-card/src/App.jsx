import Hello from "./components/Hello";
import Card from "./components/Card";

export default function App() {
  return (
    <div>
      <h1>Aula 1 — React Zero to Hero</h1>

      <Card titulo="Boas-vindas">
        <p>Hoje criamos o projeto e os primeiros componentes.</p>
      </Card>

      <Card titulo="Saudações">
        <Hello nome="Turma" />
      </Card>
    </div>
  );
}
