const container = document.getElementById('ft_list');
const taskBtn = document.getElementById('bt_add');

taskBtn.addEventListener('click', function () {
    let nomeUsuario = prompt("Insira uma nova tarefa");

    if (nomeUsuario) {
        const novaDiv = document.createElement('div');
        novaDiv.textContent = nomeUsuario;
        
        container.insertBefore(novaDiv, container.firstChild);
        salvarLista(); 
    } else {
        alert("Você não inseriu um nome ou cancelou a operação.");
    }
});

container.addEventListener('click', function (event) {
    if (event.target !== container) {
        let bolResponse = confirm("Voce deseja remover?");
        if (bolResponse) {
            event.target.remove();
            salvarLista(); 
        }
    }
});


function salvarLista() {
    localStorage.setItem('minhaLista', container,innerHTML);
}

function carregarLista() {
    const listaSalva = localStorage.getItem('minhaLista');
    
    if (listaSalva) {
        container.innerHTML = listaSalva;
    }
}

window.onload = function () {
    carregarLista();
};
