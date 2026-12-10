import { Check, ListTodo, Trash2 } from 'lucide-react';

export default function Lista({ tarefas, onAlternar, onRemover }) {
  if (tarefas.length === 0) {
    return (
      <div className="grid justify-items-center gap-3 px-5 py-11 text-center text-sm font-semibold text-muted">
        <span className="grid size-11 place-items-center rounded-xl bg-tint text-accent" aria-hidden="true"><ListTodo size={21} /></span>
        Nenhuma tarefa nesta lista.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-line">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex min-w-0 items-center gap-3 py-2.5 pr-3 pl-4 transition hover:bg-canvas/70 sm:pr-5 sm:pl-6">
          <label className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-3 text-sm font-semibold sm:text-base">
            <input type="checkbox" checked={tarefa.concluida} onChange={() => onAlternar(tarefa.id)} className="peer sr-only" />
            <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-[6px] border border-[#a7a6b7] text-transparent peer-checked:border-[#297651] peer-checked:bg-[#e2f3e9] peer-checked:text-[#245e43] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-accent"><Check size={14} strokeWidth={2.5} /></span>
            <span className="min-w-0 [overflow-wrap:anywhere] peer-checked:text-muted peer-checked:line-through">{tarefa.titulo}</span>
          </label>
          <button type="button" onClick={() => onRemover(tarefa.id)} aria-label={`Excluir ${tarefa.titulo}`} className="grid size-10 shrink-0 place-items-center rounded-xl text-muted transition hover:bg-red-50 hover:text-red-700"><Trash2 size={17} aria-hidden="true" /></button>
        </li>
      ))}
    </ul>
  );
}
