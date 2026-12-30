
const Digitetask = document.querySelector("#DigiteTask");
const dificuldade = document.querySelector("#dificuldade");
const adicionar = document.querySelector("#adicionar");
const totalTarefas = document.querySelector("#totalTarefas");
const tasks = document.querySelector("#tasks");
const dateOrigin = document.querySelector("#dateOrigin");

let tarefa = [];

function datahoje() {
    const hoje = new Date();

    const opcoes = {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    };

    dateOrigin.textContent =
        `Hoje é ${hoje.toLocaleDateString("pt-BR", opcoes)}`;
}

function pegarprioridade(prioridade) {
    switch (prioridade) {
        case "dificil":
            return { texto: "Difícil", classe: "dificil" };

        case "medio":
            return { texto: "Médio", classe: "medio" };

        case "facil":
            return { texto: "Fácil", classe: "facil" };

        default:
            return { texto: "Normal", classe: "medio" };
    }
}

function adicionartarefa() {
    const titulo = Digitetask.value.trim();

    if (titulo === "") {
        alert("Digite algo válido");
        return;
    }

    const agora = new Date();

    const horario = agora.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
    });

    tarefa.push({
        titulo: titulo,
        prioridade: dificuldade.value,
        criadoEm: horario
    });

    Digitetask.value = "";
    Digitetask.focus();

    renderizarTask();
}

function removertask(indice) {
    tarefa.splice(indice, 1);
    renderizarTask();
}

function renderizarTask() {
    tasks.innerHTML = "";

    for (let i = 0; i < tarefa.length; i++) {
        const item = tarefa[i];
        const badge = pegarprioridade(item.prioridade);

        tasks.innerHTML += `
            <li>
                <div>
                    <span class="badge ${badge.classe}">
                        ${badge.texto}
                    </span>

                    <strong>${item.titulo}</strong>

                    <small>Criada às ${item.criadoEm}</small>
                </div>

                <button
                    class="botao-del"
                    onclick="removertask(${i})">
                    Excluir
                </button>
            </li>
        `;
    }

    totalTarefas.textContent =
        `Total: ${tarefa.length} tarefa(s)`;
}

adicionar.addEventListener("click", adicionartarefa);

Digitetask.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        adicionartarefa();
    }
});

datahoje();
