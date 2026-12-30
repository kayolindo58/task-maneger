# Task Manager — Gerenciador de Tarefas

Aplicação web de gerenciamento de tarefas desenvolvida como exercício prático durante meus estudos de JavaScript e desenvolvimento Full Stack.

O projeto está sendo construído de forma incremental, acompanhando os conteúdos estudados no curso **Projeto Completo NodeJS, React, React Native, TypeScript**, da Udemy. Esta versão representa uma etapa inicial focada nos fundamentos de JavaScript no navegador e na manipulação do DOM.

> **Status:** projeto em aprendizado e evolução. A implementação atual é uma versão inicial, não um gerenciador de tarefas completo.

## Demonstração

Acesse a aplicação publicada:

**[Abrir Task Manager](https://kayolindo58.github.io/task-maneger/)**

## Funcionalidades implementadas

- Adicionar uma tarefa informando seu título.
- Classificar a tarefa por nível de dificuldade: fácil, médio ou difícil.
- Exibir a data atual em português.
- Registrar e exibir o horário de criação de cada tarefa.
- Excluir tarefas individualmente.
- Atualizar automaticamente a quantidade de tarefas exibidas.
- Adicionar tarefas pelo botão ou pressionando Enter.
- Validar o campo para impedir o cadastro de tarefas vazias.
- Interface adaptável a telas menores.

## Tecnologias utilizadas

- **HTML5:** estrutura e elementos da aplicação.
- **CSS3:** estilização, layout, efeitos visuais e responsividade.
- **JavaScript:** manipulação do DOM, eventos, arrays, funções, condicionais, objetos e datas.
- **Git e GitHub:** versionamento e hospedagem do projeto.

## Como funciona

A aplicação utiliza um array em JavaScript para armazenar temporariamente as tarefas durante a execução.

Cada tarefa é representada por um objeto com as seguintes propriedades:

| Propriedade | Descrição |
|---|---|
| `titulo` | Texto informado pelo usuário |
| `prioridade` | Nível selecionado: fácil, médio ou difícil |
| `criadoEm` | Horário em que a tarefa foi adicionada |

O fluxo principal é:

1. O usuário informa o título e seleciona a dificuldade.
2. O JavaScript valida o conteúdo digitado.
3. Uma nova tarefa é adicionada ao array.
4. A função de renderização atualiza a lista na página.
5. O contador apresenta a quantidade atual de tarefas.
6. Ao excluir uma tarefa, ela é removida do array e a interface é renderizada novamente.

## Estrutura do projeto

```text
task-maneger/
├── index.html   # Estrutura da página e estilos CSS
├── index.js     # Lógica, eventos e manipulação das tarefas
└── README.md    # Documentação do projeto
```

## Executar localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/kayolindo58/task-maneger.git
   ```

2. Entre na pasta:

   ```bash
   cd task-maneger
   ```

3. Abra o arquivo `index.html` no navegador.

Não é necessário instalar dependências ou configurar um servidor para executar esta versão.

## Conceitos praticados

Durante esta etapa, o projeto permite praticar conceitos fundamentais de JavaScript:

- Seleção de elementos com `document.querySelector()`;
- Manipulação de conteúdo com `textContent` e `innerHTML`;
- Declaração de variáveis e uso de arrays;
- Criação e chamada de funções;
- Objetos e propriedades;
- Estruturas condicionais com `if` e `switch`;
- Laços de repetição;
- Eventos com `addEventListener()`;
- Manipulação de datas com `Date`;
- Formatação de data e hora com `toLocaleDateString()` e `toLocaleTimeString()`;
- Atualização dinâmica da interface (DOM).

## Limitações atuais e próximos passos

Esta versão é intencionalmente simples e serve como etapa de aprendizado. Atualmente:

- As tarefas ficam armazenadas somente em memória; atualizar ou fechar a página apaga a lista.
- Ainda não há edição de tarefas.
- Ainda não há marcação de tarefas como concluídas.
- Não existe persistência em banco de dados ou integração com backend.
- A aplicação ainda não utiliza Node.js, React, React Native ou TypeScript.

Possíveis evoluções:

1. Persistir tarefas com `localStorage`.
2. Permitir editar tarefas.
3. Adicionar status de conclusão.
4. Filtrar e ordenar tarefas por dificuldade ou status.
5. Separar HTML, CSS e JavaScript em arquivos próprios.
6. Evoluir a aplicação conforme os próximos conteúdos do curso.

## Sobre o desenvolvimento

Este projeto faz parte da minha jornada de aprendizado em desenvolvimento web. A ideia é registrar a evolução prática dos conhecimentos adquiridos, testar conceitos e melhorar a implementação gradualmente — sem apresentar funcionalidades futuras como se já estivessem prontas.

**Desenvolvido por [Kayo Julian](https://github.com/kayolindo58).**

[Repositório no GitHub](https://github.com/kayolindo58/task-maneger) · [Aplicação publicada](https://kayolindo58.github.io/task-maneger/)
