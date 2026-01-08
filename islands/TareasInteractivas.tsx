import { useEffect, useState } from "preact/hooks";

type Tarea = {
  id: number;
  texto: string;
};

export default function TareasPendientes() {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [nuevaTarea, setNuevaTarea] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("tareas");
    if(saved)
      {
        setTareas(JSON.parse(saved)); 
      } 
  }, []);

  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  const AgregarTarea = () => {
    if (nuevaTarea.trim() === "") {return};

    setTareas([
      ...tareas,
      {
        id: Date.now(),
        texto: nuevaTarea
      }
    ]);

    setNuevaTarea("");
  };

  const BorrarTarea = (id: number) => {
    setTareas(tareas.filter(t => t.id !== id));
  };

  return (
    <div>
      <div class="tareas-container">
      <input
        class="input_tarea"
        placeholder="Nueva tarea"
        value={nuevaTarea}
        onInput={(e) => setNuevaTarea(e.currentTarget.value)}
      /><p></p>
      <button class="create_button" onClick={AgregarTarea}>Crear Tarea</button>
      </div>

      {tareas.length === 0 && <><h1>No hay tareas pendientes</h1> <img src="images/bloc_tick_verde.jpg" alt="No hay tareas" /></>}

      {tareas.map((tarea) => (
        <div key={tarea.id} class="tarea">
        <li class="tarea-texto">{tarea.texto}</li>
        <button class="delete-button" onClick={() => BorrarTarea(tarea.id)}>Eliminar</button>
        </div>
      ))}
    </div>
  );
}
