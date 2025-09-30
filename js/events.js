$(document).ready(function(){
    $("#cep").on("keyup", function(){
        let cep = $(this).val();
        let msg =  $("#msg");
        let city = $("#city");
        console.log(cep)
        if(cep.length === 5){
            $(this).val(cep + "-");
        }
        if(cep.length === 9){
            msg.text("")
            $.ajax({
                method: "GET",
                url: `https://viacep.com.br/ws/${cep}/json/`,
                dataType: "json",
                success: function(data){
                    city.val(data.localidade)
                },
                error: function(err){
                    console.log(err)
                }
            })
        }else{
            msg.text("Cep Inválido")
        }
    })
})