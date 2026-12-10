# Em Dia · Gerenciador de tarefas

Entregável 04 da atividade de React. O app usa React, Vite e Tailwind CSS para adicionar, concluir, reabrir, filtrar e excluir tarefas. A lista começa com quatro exemplos, e as alterações duram até recarregar a página.

**Repositório da entrega:** [MatheusCarvalhon/entregavel-04](https://github.com/MatheusCarvalhon/entregavel-04)

## Executar localmente

Requer Node.js 20.19+ ou 22.12+ e npm.

```bash
git clone https://github.com/MatheusCarvalhon/entregavel-04.git
cd entregavel-04
npm ci
npm run dev
```

Use o endereço exibido pelo Vite. Para gerar o build de produção, execute `npm run build`.

## Roteiro da atividade

1. **Estado no filho.** `Lista` mantinha as tarefas em seu próprio `useState`. Ela renderizava e alternava as tarefas sem disponibilizar o estado para `App`. [Primeiro commit do exercício](https://github.com/MatheusCarvalhon/entregavel-04/commit/6ccaa0e).
2. **Estado no pai.** Na refatoração, `App` passou a manter a lista. `Formulario` recebe `onAdicionar`, e `Lista` recebe as tarefas por `props`, junto com `onAlternar` e `onRemover`. Um `useEffect` com `[pendentes]` sincroniza o título da aba com a contagem.
3. **Timer.** `TempoNaPagina` inicia um `setInterval` em um efeito com `[]`, exibe o tempo transcorrido em `HH:MM:SS` e chama `clearInterval` na função de limpeza.

## Reflexão

### O que acontece se omitirmos o array de dependências do `useEffect`?

Ao chamar `useEffect(efeito)` sem o segundo argumento, o efeito roda após a montagem e após cada atualização confirmada do componente. Se houver uma função de limpeza, o React chama essa função antes de executar o efeito novamente e ao desmontar o componente. Um efeito que atualiza o estado a cada execução pode provocar um ciclo de renderizações. Com `[]`, o efeito roda na montagem e a limpeza ocorre na desmontagem. Com `[pendentes]`, ele roda na montagem e quando essa contagem muda. Em desenvolvimento, `StrictMode` executa um ciclo extra de configuração e limpeza para verificar a simetria entre as duas operações.

### Como funciona o fluxo de dados no lifting state up?

O estado sobe para o ancestral comum dos componentes que precisam dele. No projeto, `App` é a fonte da lista de tarefas. Os dados descem por `props` até `Lista`. As ações sobem por callbacks que o pai passou aos filhos. Quando a pessoa envia o formulário, `Formulario` chama `onAdicionar` com o texto validado. `App` atualiza a lista com `setTarefas`, e a próxima renderização entrega os dados atualizados a `Lista` e recalcula a contagem usada no título da aba.
