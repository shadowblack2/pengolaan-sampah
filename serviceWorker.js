let rtp = "rtp-v3"
const assets = [
    "/assets/img/gift.svg",
    "/assets/img/home.svg",
    "/assets/img/hydro-flask.jpg",
    "/assets/img/limbah-bahan-kimia.jpg",
    "/assets/img/limbah-pabrik.jpg",
    "/assets/img/person.svg",
    "/assets/img/recycle-sign.png",
    "/assets/img/reusable-mask.jpg",
    "/assets/img/reusable-spoon-and-fork.jpg",
    "/assets/img/sampah-batu-baterai.jpg",
    "/assets/img/sampah-daun.jpg",
    "/assets/img/sampah-detergen.jpg",
    "/assets/img/sampah-kaca.jpg",
    "/assets/img/sampah-kaleng.jpg",
    "/assets/img/sampah-kayu.jpg",
    "/assets/img/sampah-kotoran-hewan.jpg",
    "/assets/img/sampah-plastik.jpg",
    "/assets/img/sampah-sisa-makanan.jpg",
    "/assets/img/sampah-telur.jpg",
    "/assets/img/stainless-straw.jpg",
    "/assets/img/splash-screen.jpg",
    "/assets/loader/96x96.gif",
    "/assets/logo/logo-rtp.png",
    "/assets/img/green-trash.png",
    "/assets/img/red-trash.png",
    "/assets/img/yellow-trash.png",
]
const file=[
    "/index.html",
    "/account-page.html",
    "/login.html",
    "/register.html",
    "/question_page.html",
    "/prize-page.html",
    "/map.html",
    "/style.css",
    "/login-page.css",
    "/src/js/all.js",
    "/all.css",
    "/src/js/jquery-new.js",
    "/sweetalert/dist/sweetalert2.all.js",
    "/sweetalert/dist/sweetalert2.css",
    "/btiga.css",
    "/btiga.html",
    "/organik.html",
    "/anor.css",
    "/anor.html",
    "/detail_page.html"
]

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(rtp).then((cache) => {
            return cache.addAll(assets.concat(file))
        }).catch((err)=>{
            // console.error(err)
            return new Promise((reject)=>{
                reject("error"+err)
            })
        })
    )
})
self.addEventListener('fetch',fetchEvent=>{
    fetchEvent.respondWith(
        caches.match(fetchEvent.request).then(res=>{
            return res || fetch(fetchEvent.request)
        })
    )
})