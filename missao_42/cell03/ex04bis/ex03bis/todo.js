$(document).ready(function () {
    const container = $('#ft_list');
    const taskBtn = $('#bt_add');

    carregarLista();

    taskBtn.on('click', function () {
        let nomeUsuario = prompt("Insira uma nova tarefa");

        if (nomeUsuario) {
            const $novaDiv = $('<div></div>').text(nomeUsuario);
            container.prepend($novaDiv);
            
            salvarLista();
        } else {
            alert("Você não inseriu um nome ou cancelou a operação.");
        }
    });

    container.on('click', 'div', function () {
        let bolResponse = confirm("Você deseja remover?");
        if (bolResponse) {
            $(this).remove();
            salvarLista();
        }
    });

    function salvarLista() {
        localStorage.setItem('minhaLista', container.html());
    }

    function carregarLista() {
        const listaSalva = localStorage.getItem('minhaLista');
        if (listaSalva) {
            container.html(listaSalva);
        }
    }
});
