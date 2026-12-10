import { useEffect, useRef, useState } from 'react';
import { Check, Circle, CircleCheck, Layers3, ListTodo } from 'lucide-react';
import '@fontsource-variable/dm-sans';
import './styles.css';
import Formulario from './Formulario.jsx';
import Lista from './Lista.jsx';
import TempoNaPagina from './TempoNaPagina.jsx';

const tarefasIniciais = [
  { id: 1, titulo: 'Revisar materiais da semana', concluida: false },
  { id: 2, titulo: 'Preparar a próxima atividade', concluida: false },
  { id: 3, titulo: 'Praticar exercícios de React', concluida: false },
  { id: 4, titulo: 'Organizar os arquivos de estudo', concluida: true },
];

const filtros = [
  { id: 'todas', rotulo: 'Todas as tarefas', Icone: Layers3 },
  { id: 'pendentes', rotulo: 'Pendentes', Icone: Circle },
  { id: 'concluidas', rotulo: 'Concluídas', Icone: CircleCheck },
];

export default function App() {
  const [tarefas, setTarefas] = useState(tarefasIniciais);
  const [filtro, setFiltro] = useState('todas');
  const proximoId = useRef(tarefasIniciais.length + 1);

  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length;
  const concluidas = tarefas.length - pendentes;
  const contagem = { todas: tarefas.length, pendentes, concluidas };
  const tituloLista = filtros.find(({ id }) => id === filtro).rotulo;
  const tarefasVisiveis = filtro === 'todas'
    ? tarefas
    : tarefas.filter((tarefa) => tarefa.concluida === (filtro === 'concluidas'));

  useEffect(() => {
    document.title = pendentes === 1 ? '1 tarefa pendente · Em Dia' : `${pendentes} tarefas pendentes · Em Dia`;
  }, [pendentes]);

  function adicionarTarefa(titulo) {
    const tarefa = { id: proximoId.current, titulo, concluida: false };
    proximoId.current += 1;
    setTarefas((atuais) => [...atuais, tarefa]);
    setFiltro('todas');
  }

  function alternarTarefa(id) {
    setTarefas((atuais) => atuais.map((tarefa) => tarefa.id === id
      ? { ...tarefa, concluida: !tarefa.concluida }
      : tarefa));
  }

  function removerTarefa(id) {
    setTarefas((atuais) => atuais.filter((tarefa) => tarefa.id !== id));
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-4 border-b border-line bg-white px-4 py-4 sm:px-7 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:items-stretch lg:gap-9 lg:border-r lg:border-b-0 lg:px-5 lg:py-7">
        <div className="flex min-w-0 items-center gap-2.5 lg:px-1">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-accent text-white shadow-sm shadow-accent/30 lg:size-10"><ListTodo size={21} /></span>
          <span className="text-[1.3rem] font-black tracking-tight">Em<span className="text-accent"> Dia</span></span>
        </div>

        <nav aria-label="Filtrar tarefas" className="col-span-2 row-start-2 grid grid-cols-3 gap-1.5 lg:col-auto lg:row-auto lg:flex lg:flex-col">
          {filtros.map(({ id, rotulo, Icone }) => (
            <button key={id} type="button" aria-pressed={filtro === id} onClick={() => setFiltro(id)} className="flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-xl px-1.5 py-2 text-center text-xs font-bold text-muted transition hover:bg-canvas aria-pressed:bg-tint aria-pressed:text-accent sm:gap-2.5 sm:px-3 sm:text-sm lg:justify-start lg:text-left">
              <Icone size={17} aria-hidden="true" className="hidden shrink-0 min-[400px]:block" />
              <span>{rotulo}</span>
              <span aria-hidden="true" className="hidden rounded-md bg-white/80 px-1.5 py-0.5 text-xs tabular-nums lg:ml-auto lg:block">{contagem[id]}</span>
            </button>
          ))}
        </nav>

        <TempoNaPagina />
      </aside>

      <main className="mx-auto w-full max-w-[68rem] px-4 py-6 sm:px-8 sm:py-9 lg:px-10 lg:py-11 xl:px-14">
        <section aria-labelledby="titulo" className="relative overflow-hidden rounded-[26px] bg-[#292345] px-6 pt-8 pb-7 text-white sm:px-9 sm:pt-10 sm:pb-9">
          <div aria-hidden="true" className="pointer-events-none absolute -top-22 -right-23 size-76 rounded-full border border-[#a79bec]/30 before:absolute before:inset-8 before:rounded-full before:border before:border-[#a79bec]/30 after:absolute after:inset-16 after:rounded-full after:border after:border-[#a79bec]/30 sm:-right-7 sm:size-84" />
          <div aria-hidden="true" className="pointer-events-none absolute top-13 right-15 hidden size-27 rotate-[12deg] place-items-center rounded-[30px] border border-[#c4b9ff]/35 bg-[#a79bec]/15 text-[#d5caff] shadow-2xl shadow-[#1a1432]/50 sm:grid lg:right-20"><Check size={47} strokeWidth={1.5} /></div>
          <div className="relative">
            <h1 id="titulo" className="max-w-xl text-[clamp(2.25rem,6vw,4rem)] leading-[1.02] font-black tracking-[-0.055em]">Minhas tarefas</h1>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold tabular-nums sm:mt-7 sm:gap-3 sm:text-sm" aria-live="polite">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[#f1ecff]"><span className="size-2 rounded-full bg-[#c1adff]" aria-hidden="true" />{pendentes} {pendentes === 1 ? 'pendente' : 'pendentes'}</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[#f0fff7]"><span className="size-2 rounded-full bg-[#94e8b9]" aria-hidden="true" />{concluidas} {concluidas === 1 ? 'concluída' : 'concluídas'}</span>
            </div>
          </div>
        </section>

        <Formulario onAdicionar={adicionarTarefa} />

        <section aria-labelledby="titulo-lista" className="mt-7 overflow-hidden rounded-[22px] border border-line bg-white shadow-sm shadow-[#28213d]/4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-4 sm:px-6 sm:py-5">
            <h2 id="titulo-lista" className="text-xl font-extrabold tracking-tight">{tituloLista}</h2>
            <span className="rounded-full bg-canvas px-2.5 py-1 text-xs font-bold text-muted tabular-nums">{tarefasVisiveis.length} {tarefasVisiveis.length === 1 ? 'tarefa' : 'tarefas'}</span>
          </div>
          <Lista tarefas={tarefasVisiveis} onAlternar={alternarTarefa} onRemover={removerTarefa} />
        </section>
      </main>
    </div>
  );
}
