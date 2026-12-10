import { useState } from 'react';

export default function Lista() {
  const [tarefas, setTarefas] = useState([
    { id: 1, titulo: 'Revisar materiais da semana', concluida: false },
    { id: 2, titulo: 'Preparar a próxima atividade', concluida: false },
    { id: 3, titulo: 'Organizar os arquivos de estudo', concluida: true },
  ]);

  function alternarTarefa(id) {
    setTarefas((atuais) => atuais.map((tarefa) => tarefa.id === id
      ? { ...tarefa, concluida: !tarefa.concluida }
      : tarefa));
  }

  return (
    <ul>
      {tarefas.map((tarefa) => (
        <li key={tarefa.id}>
          <label>
            <input type="checkbox" checked={tarefa.concluida} onChange={() => alternarTarefa(tarefa.id)} />
            {tarefa.titulo}
          </label>
        </li>
      ))}
    </ul>
  );
}
