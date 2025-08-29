//Esconder o formulário do cadastro.

$(document).ready(function(){
    $("#botao-cadastrar").click(function(){
        $("#form-cadastrar").slideToggler("slow");
        $("#section-login").slideToggler("slow");
        $("botao-cadastrar").hide();
    })
})