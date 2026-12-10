# Em Dia · Gerenciador de tarefas

Entregável 04 da atividade de React. O app usa React, Vite e Tailwind CSS para adicionar, concluir, reabrir, filtrar e excluir tarefas. A lista começa com quatro exemplos, e as alterações duram até recarregar a página.

## Reflexão

### O que acontece se omitirmos o array de dependências do `useEffect`?

Ao chamar `useEffect(efeito)` sem o segundo argumento, o efeito roda após a montagem e após cada atualização confirmada do componente. Se houver uma função de limpeza, o React chama essa função antes de executar o efeito novamente e ao desmontar o componente. Um efeito que atualiza o estado a cada execução pode provocar um ciclo de renderizações. Com `[]`, o efeito roda na montagem e a limpeza ocorre na desmontagem. Com `[pendentes]`, ele roda na montagem e quando essa contagem muda. Em desenvolvimento, `StrictMode` executa um ciclo extra de configuração e limpeza para verificar a simetria entre as duas operações.

### Como funciona o fluxo de dados no lifting state up?

O estado sobe para o ancestral comum dos componentes que precisam dele. No projeto, `App` é a fonte da lista de tarefas. Os dados descem por `props` até `Lista`. As ações sobem por callbacks que o pai passou aos filhos. Quando a pessoa envia o formulário, `Formulario` chama `onAdicionar` com o texto validado. `App` atualiza a lista com `setTarefas`, e a próxima renderização entrega os dados atualizados a `Lista` e recalcula a contagem usada no título da aba.
