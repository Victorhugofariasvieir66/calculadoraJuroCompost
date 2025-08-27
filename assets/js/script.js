document.getElementById('calculate').addEventListener('click', function(){
    // Obter os valores dos inputs
    const value = document.getElementById('value').value;
    const fee = (document.getElementById('fee').value) / 100;
    const time = document.getElementById('time').value;
    // Calcular o montante usando a fórmula do juro composto
    const total = value * (1 + fee)**time;

    // Exibir o resultado formatado como moeda brasileira
    document.getElementById('total').innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
});
document.getElementById('reset').addEventListener('click', function() {
    document.getElementById('value').value = "";
    document.getElementById('fee').value = "";
    document.getElementById('time').value = "";
    document.getElementById('total').innerText = "";
});