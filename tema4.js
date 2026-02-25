function calcular() {
    const campo1 = document.getElementById('nota1');
    const campo2 = document.getElementById('nota2');
    const displayMedia = document.getElementById('res-media');
    const displaySituacao = document.getElementById('res-situacao');

    const n1 = parseFloat(campo1.value);
    const n2 = parseFloat(campo2.value);

    if (isNaN(n1) || isNaN(n2)) {
        alert("Erro: Digite as duas notas!");
        return;
    }

    const media = (n1 + n2) / 2;
    let situacao = "";

    if (media >= 0 && media <= 4.5) {
        situacao = "Aluno Reprovado";
    } 
    else if (media > 4.5 && media <= 6.5) {
        situacao = "Aluno em Recuperação";
    } 
    else if (media >= 7 && media <= 10) {
        situacao = "Aluno Aprovado";
    } 
   
    displayMedia.innerText = "Média: " + media.toFixed(1);
    displaySituacao.innerText = "Situação: " + situacao;
}