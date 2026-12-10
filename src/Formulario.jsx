import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';

export default function Formulario({ onAdicionar }) {
  const [titulo, setTitulo] = useState('');
  const [erro, setErro] = useState(false);
  const input = useRef(null);

  function enviar(event) {
    event.preventDefault();
    const tituloLimpo = titulo.trim();

    if (!tituloLimpo) {
      setErro(true);
      input.current?.focus();
      return;
    }

    onAdicionar(tituloLimpo);
    setTitulo('');
    setErro(false);
    input.current?.focus();
  }

  return (
    <form onSubmit={enviar} noValidate aria-labelledby="nova-tarefa-label" className="mt-7 rounded-[22px] border border-line bg-white p-4 shadow-sm shadow-[#28213d]/4 sm:p-6">
      <label id="nova-tarefa-label" htmlFor="nova-tarefa" className="mb-3 block text-[1.1rem] font-extrabold tracking-tight">Nova tarefa</label>
      <div className="grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto]">
        <input
          ref={input}
          id="nova-tarefa"
          name="nova-tarefa"
          value={titulo}
          onChange={(event) => { setTitulo(event.target.value); setErro(false); }}
          aria-invalid={erro}
          aria-describedby={erro ? 'nova-tarefa-erro' : undefined}
          maxLength={120}
          placeholder="Ex.: Revisar a aula de React"
          required
          className={`min-h-12 w-full rounded-xl border px-3.5 text-sm placeholder:text-muted ${erro ? 'border-red-600 bg-red-50' : 'border-line bg-canvas'}`}
        />
        <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-bold text-white transition hover:bg-accent-hover"><Plus size={17} aria-hidden="true" /> Adicionar tarefa</button>
      </div>
      {erro && <p role="alert" id="nova-tarefa-erro" className="mt-2 text-sm font-semibold text-red-700">Digite um nome para a tarefa.</p>}
    </form>
  );
}
