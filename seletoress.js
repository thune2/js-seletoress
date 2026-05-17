<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Lista de Tarefas</title>

  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f4f4f4;
      display: flex;
      justify-content: center;
      padding-top: 50px;
    }

    .container {
      background: white;
      width: 400px;
      padding: 25px;
      border-radius: 10px;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
    }

    h1 {
      text-align: center;
      color: #333;
    }

    .input-area {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    input[type="text"] {
      flex: 1;
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 5px;
    }

    button {
      padding: 10px 15px;
      border: none;
      background: #007bff;
      color: white;
      border-radius: 5px;
      cursor: pointer;
      transition: 0.3s;
    }

    button:hover {
      background: #0056b3;
    }

    ul {
      list-style: none;
      padding: 0;
    }

    li {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #fafafa;
      padding: 10px;
      margin-bottom: 10px;
      border-radius: 5px;
      transition: 0.3s;
    }

    .concluida {
      text-decoration: line-through;
      color: gray;
      opacity: 0.7;
    }

    .nao-concluida {
      color: #222;
      font-weight: bold;
    }
  </style>
</head>
<body>

  <div class="container">
    <h1>Lista de Tarefas</h1>

    <div class="input-area">
      <input type="text" id="descricao" placeholder="Digite uma tarefa">
      <button onclick="adicionarTarefa()">Adicionar</button>
    </div>

    <ul id="listaTarefas"></ul>
  </div>

  <script>
    // Array de objetos Tarefa
    const tarefas = [];

    // Função para adicionar tarefa
    function adicionarTarefa() {
      const input = document.getElementById("descricao");
      const descricao = input.value.trim();

      if (descricao === "") {
        alert("Digite uma tarefa!");
        return;
      }

      // Adiciona nova tarefa ao array
      tarefas.push({
        descricao: descricao,
        status: false // false = não concluída
      });

      input.value = "";

      renderizarTarefas();
    }

    // Função para alterar status da tarefa
    function alterarStatus(indice) {
      tarefas[indice].status = !tarefas[indice].status;

      renderizarTarefas();
    }

    // Função para renderizar tarefas
    function renderizarTarefas() {
      const lista = document.getElementById("listaTarefas");

      lista.innerHTML = "";

      tarefas.forEach((tarefa, indice) => {
        const item = document.createElement("li");

        item.innerHTML = `
          <input 
            type="checkbox"
            ${tarefa.status ? "checked" : ""}
            onchange="alterarStatus(${indice})"
          >

          <span class="${
            tarefa.status ? "concluida" : "nao-concluida"
          }">
            ${tarefa.descricao}
          </span>
        `;

        lista.appendChild(item);
      });
    }
  </script>

</body>
</html>