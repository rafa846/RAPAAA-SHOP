const body = document.body;
const keranjang = document.getElementById("keranjang");
const burger = document.querySelector(".hamburger");
const conkeranjang = document.querySelector(".conkeranjang");
const menu = document.querySelector(".menu");
const back = document.getElementById("back");
const tambah = document.getElementById("tambah");
const saldopage = document.getElementById("angka");
const belanjaaan = document.getElementById("belanjaan");
const lanjut = document.getElementById("lanjut");
const HargaSemua = [];
const bayar = document.getElementById("bayar");
const pesan = document.getElementById("btn");
const loading = document.querySelector(".con-load");


keranjang.addEventListener("click", () => {
    if (conkeranjang.style.opacity === "1") {
        conkeranjang.style.opacity = "0"
        conkeranjang.style.zIndex = "-1"
        body.style.overflowY = "scroll"
        conkeranjang.style.backdrop = "none"
        tambah.style.zIndex = "9999"
        menu.style.zIndex = "99999"
    } else {
        // kalau tertutup → buka
        conkeranjang.style.opacity = "1";
        conkeranjang.style.zIndex = "9999999";
        body.style.overflowY = "hidden";
        conkeranjang.style.backdrop = "blur";
        tambah.style.zIndex = "0";
        menu.style.zIndex = "0";

    }
})


burger.addEventListener("click", () => {
    menu.classList.toggle("active")
    tambah.classList.toggle("hilang")
})
saldopage.innerHTML = "Rp.0"




// const total = HargaSemua.reduce((a,b) => a + b,0)

// lanjut.addEventListener("click", () => {
//     belanjaaan.innerHTML = `total harganya ${total}`
// })
let total = 0;
// if (HargaSemua.length === 0) {
//     lanjut.style.display = "none";
// } else {
//     lanjut.style.display = "flex";
// }

lanjut.addEventListener("click", () => {

    total = HargaSemua.reduce((a, b) => a + b, 0); // dihitung setiap kali klik
    belanjaaan.innerHTML += `<br><strong>Total harganya: Rp.${total.toLocaleString()}</strong>`;
    bayar.style.opacity = "1";
    lanjut.style.opacity = "0"
    lanjut.style.display = "none"

});
function catet(barang, harga) {
    const hbarang = Number(harga);
    const harganum = hbarang.toLocaleString()
    belanjaaan.innerHTML += barang + ` : ${harganum}<br><br>`;
    HargaSemua.push(hbarang)
    lanjut.style.display = "flex"
    lanjut.style.justifyContent = "center"
    lanjut.style.alignItems = "center"
    lanjut.style.opacity = "1"
}


let saldo = 0;
tambah.addEventListener("click", () => {
    const input = prompt("masukkan saldo anda");
    saldo = Number(input);
    saldopage.innerHTML = `Rp.${saldo.toLocaleString()}`;
})
bayar.addEventListener("click", () => {
    bayar.style.opacity = "0"
    belanjaaan.innerHTML = ""
    loading.style.opacity = "1"
    loading.style.zIndex = "99999"
    setTimeout(() => {
        if (saldo < total) {
            alert("Saldo belum mencukupi")
        } else if (saldo > total) {
            const checkout = saldo - total;
            alert(`sisa saldo anda tinggal Rp.${checkout.toLocaleString()}`)
        } else if (saldo == total) {
            alert("Saldo kamu pas bangett")
        }
        bayar.style.opacity = "0"
        belanjaaan.innerHTML = ""
        updateSaldo()
        loading.style.opacity = "0"
        loading.style.zIndex = "-1"
    }, 2000)

})

function updateSaldo() {
    const hargaAkhir = saldo - total
    if (saldo > total || saldo == total) {
        saldopage.innerHTML = `Rp.${hargaAkhir.toLocaleString()}`
    }else if(saldo < total) {
        `Rp.${saldo.toLocaleString()}`
    }
}


back.addEventListener("click", () => {
    if (conkeranjang.style.opacity === "1") {
        conkeranjang.style.opacity = "0"
        conkeranjang.style.zIndex = "0"
        menu.style.zIndex = "99999"
        body.style.overflowY = "scroll"
        tambah.style.zIndex = "99999"
    }
})


