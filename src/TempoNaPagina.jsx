import { useEffect, useState } from 'react';
import { Timer } from 'lucide-react';

function formatarTempo(segundos) {
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor(segundos / 60) % 60;
  return [horas, minutos, segundos % 60].map((valor) => String(valor).padStart(2, '0')).join(':');
}

export default function TempoNaPagina() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    const inicio = performance.now();
    const intervalo = window.setInterval(() => {
      setSegundos(Math.floor((performance.now() - inicio) / 1000));
    }, 1000);

    return () => window.clearInterval(intervalo);
  }, []);

  return (
    <div className="col-start-2 row-start-1 flex items-center gap-2 rounded-xl bg-tint px-2.5 py-1.5 lg:mt-auto lg:gap-3 lg:rounded-2xl lg:p-3.5">
      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/80 text-accent lg:size-9" aria-hidden="true"><Timer size={18} /></span>
      <div>
        <span id="tempo-label" className="block text-[0.65rem] font-bold text-muted lg:text-xs">Tempo nesta página</span>
        <span role="timer" aria-labelledby="tempo-label" className="block text-sm leading-tight font-black tracking-wide text-accent tabular-nums lg:mt-0.5 lg:text-lg">{formatarTempo(segundos)}</span>
      </div>
    </div>
  );
}
