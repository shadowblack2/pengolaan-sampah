// FOR INDEX 
$("#pembuka").css('display','none')
$.ajax({
    type:"GET",
    headers:{
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json"
    },
    url:"https://free-guiltless-avatar.glitch.me/list?email="+window.localStorage.getItem('email'),
    beforeSend:()=>{
        $("#load").html(
            "<div class='col-12 box-radius-green p-2'>"+
            '<h5 style="width: 10rem" id="name">Loading...</h5>'+
            "</div>"
        )
    },
    success:(res)=>{
        if(res != null){
            $("#load").hide()
            $('#pembuka').show('fast')
            $("#poin").append(res.poin)
            $("#nama").append(res.username)
            $("#rtp").append(res.id)
            $("#email").append(res.email)
            $("#telp").append(res.telephone)
        }else{
            $("#load").html(
                "<div class='col-12 radius_green p-2'>"+
                '<h5 style="width: 10rem" id="name">Selamat Datang</h5>'+
                "</div>"
            )
        }
    },
    error:()=>{
        console.log("error")
    }
})