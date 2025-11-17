function alert_info(title, isi,link) {
    Swal.fire({
        allowOutsideClick: false,
        icon: "info",
        title: "<strong>" + title + "</strong>",
        html: isi,
        // showCancelButton: true,
    }).then((result) => {
        if (result.value) {
            window.location.href = link
        }
    });
}

let title = $(document).getUrlParam("title")
let tipe = $(document).getUrlParam("tipe")

if(!tipe){
    alert_info("Title blank","Tidak ada judul","index.html")
}else{
    if(tipe == "organik"){
        if(title == "sampah-daun"){

        }
    }
    if(tipe == "anorganik"){
        if(title == ""){

        }
    }
    if(tipe == "btiga"){
        if(title == ""){

        }
    }
}