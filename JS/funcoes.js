function topo(){
    window.scroll({
        top:0,
        left:0,
        behavior:'smooth'
    })
}
function login(){
    var logado = 0;
    var usuario = document.getElementById('usuario').value
    var senha = document.getElementById('senha').value
    if(usuario == 'admin' && senha == '1234'){
        alert("Bem-vindo Admin")
        window.location = 'index.html';
        logado = 1;
    }
    if(logado == 0){
        alert("Usuário/Senha inválidos")
    }
}   
function cadastrar(){
    alert('Cadastro realizado!');
    window.location.href='index.html'
}