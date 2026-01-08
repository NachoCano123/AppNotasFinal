interface Props {
  children: preact.ComponentChildren;
}

export default function Layout({ children }: Props) {
  return (
    <>
      <div className="layout">
        <a class="link_Layout" href="/">Inicio</a>
        <a class="link_Layout" href="/enviar_nota">Mis Notas</a>
        <a class="link_Layout" href="/crear_nota">Crear Nota</a>
        <a class="link_Layout" href="/categorias">Ver Categorías</a>
        <a class="link_Layout" href="/tareas">Tareas pendientes</a>
      </div>
      {children}
    </>
  );
}