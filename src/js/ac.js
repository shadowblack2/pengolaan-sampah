// FOR ACCOUNT PAGE
// $('#all').hide()
$(document).ready(()=>{
    $.ajax({
        type:"GET",
        headers:{
            "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json"
        },
        url:"https://free-guiltless-avatar.glitch.me/list?email="+window.localStorage.getItem('email'),
        beforeSend:()=>{
            $('#all').css('display','none')
            $('#load').html(
                "<img id='load' src='./assets/loader/96x96.gif' class='pt-5 pl-5 ml-5 mt-5' />"
            )
        },
        success:(res)=>{
            if(res == null){
                // $("#all").show()
                $("#load").html("<img src='./assets/logo/logo-rtp.png' class='pt-5 text-center img-fluid' style='margin:0'>"
                +"<h3 class='text-center' style='color:black'>"
                +"<a href='login.html'>Login&nbsp;</a>dulu ya&nbsp;atau&nbsp;"
                +"<a href='register.html'>Register</a>&nbsp;OKAY :)</h3>"
                )
            }else{
                $("#load").hide()
                $('#all').show('fast')
                $("#poin").append(res.poin)
                $("#name").append(res.username)
                $("#rtp").append(res.id)
                $("#email").append(res.email)
                $("#telp").append(res.telephone)
            }
        },
        error:()=>{
            console.log("error")
        },
    })
})