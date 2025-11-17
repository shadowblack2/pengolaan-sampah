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
let tipe = $(document).getUrlParam("tipe")
if(tipe == "organik-basah"){
    $("a.link2").attr('href','organik.html')
    $("a.icon-back").attr('href','organik.html')
    $("a.link2").text("Organik Basah")
}
else if(tipe == "organik-kering"){
    $("a.link2").attr('href','organik.html')
    $("a.link2").text("Organik Kering")
}