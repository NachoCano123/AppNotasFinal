import { useEffect, useRef } from "preact/hooks";
import Chart from "https://esm.sh/chart.js@4.5.1/auto?bundle";
import { notas } from "../Types.ts";

export default function Categorias() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) {return};

    const categorias: Record<string, number> = {};
    notas.forEach((nota) => {
      categorias[nota.category] = (categorias[nota.category] ?? 0) + 1;
    });

    const chart = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: Object.keys(categorias),
        datasets: [
          {
            label: "Número de notas por categoría",
            data: Object.values(categorias),
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });

    return () => chart.destroy();
  }, []);

  return (
    <div style={{ width: "80%", height: "400px", margin: "0 auto" }}>
      <canvas ref={canvasRef} />
    </div>
  );
}
