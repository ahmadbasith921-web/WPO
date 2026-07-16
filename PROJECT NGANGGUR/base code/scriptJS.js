let keranjang = [];

function cariMenu() {
    let input = document.getElementById("inputPencarian").value.toLowerCase();

    //Penanda supaya item yang ilang tetep muncul kalau dicari
    if (input !== "") {
        document.body.classList.add("sedang-ngetik-search");
    } else {
        document.body.classList.remove("sedang-ngetik-search");
    }

    let kumpulanKategori = document.getElementsByClassName("kategori-box");
    for (let i = 0; i < kumpulanKategori.length; i++) {
        let kategoriBox = kumpulanKategori[i];
        let listMenu = kategoriBox.getElementsByTagName("li");

        let adaYangCocok = false;

        for (let j = 0; j < listMenu.length; j++) {

            //Ilangin tombol "Tampilkan lebih lanjut" selama user ngetik pencarian
            if (listMenu[j].classList.contains("btn-tampil-banyak")) {
                if (input !== "") {
                    listMenu[j].style.display = "none";
                } else {
                    listMenu[j].style.display = "";
                }
                continue;
            }

            let teksMenu = listMenu[j].textContent.toLowerCase();

            if (teksMenu.includes(input)) {
                listMenu[j].classList.remove("hilang");
                adaYangCocok = true;
            } else {
                listMenu[j].classList.add("hilang");
            }
        }

        if (adaYangCocok === true) {
            kategoriBox.style.display = "";
        } else {
            kategoriBox.style.display = "none";
        }
    }
}

function sinkronSearchNavbar() {
    let ketikaNavbar = document.getElementById("pencarianNavbar").value;

    document.getElementById("inputPencarian").value = ketikaNavbar;
    cariMenu();
}

function aktifkanSearch() {
    document.body.classList.add("mode-search");
}

function tutupSearch() {
    document.body.classList.remove("mode-search");
    document.getElementById("inputPencarian").value = "";
    cariMenu();
}

//Fungsi munculin list ekstra
function tampilkanLebih(tombol, namaClass) {
    let items = document.getElementsByClassName(namaClass);

    let posisiSembunyi = items[0].classList.contains('disembunyikan');

    for (let i = 0; i < items.length; i++) {
        if (posisiSembunyi) {
            items[i].classList.remove('disembunyikan');
        } else {
            items[i].classList.add('disembunyikan');
        }
    }

    // Ubah teks di tombolnya
    if (posisiSembunyi) {
        tombol.innerHTML = "Tampilkan lebih sedikit";
    } else {
        tombol.innerHTML = "Tampilkan lebih lanjut";
    }
}

function tambahKeKeranjang(namaBarang, hargaBarang) {
    keranjang.push({ nama: namaBarang, harga: hargaBarang });
    perbaruiTampilanKeranjang();
}

function hapusBarang(index) {
    keranjang.splice(index, 1);
    perbaruiTampilanKeranjang();
}

function perbaruiTampilanKeranjang() {
    let wadahUl = document.getElementById("daftarKeranjang");
    wadahUl.innerHTML = "";

    let totalBelanja = 0;

    for (let i = 0; i < keranjang.length; i++) {
        wadahUl.innerHTML += "<li>" + keranjang[i].nama + " - Rp " + keranjang[i].harga + " <button class='btn-hapus' onclick='hapusBarang(" + i + ") '>X</button></li>";

        totalBelanja += keranjang[i].harga
    }

    document.getElementById("totalBelanja").textContent = totalBelanja;
}

//Belom di add ke GitHub//
function BukaTutupKeranjang() {
    let kotak = document.getElementById("kotakPopUpKeranjang");

    if (kotak.style.display === "none" || kotak.style.display === "") {
        kotak.style.display = "block";
    } else {
        kotak.style.display = "none";
    }
}

function resetKeranjang() {
    keranjang = [];
    perbaruiTampilanKeranjang();
}

//navbar scroll//
let kolomNavbar = document.getElementById("pencarianNavbar");
let navbar = document.getElementById("navbar");

function aturNavbar() {
    let posisiScroll = document.body.scrollTop || document.documentElement.scrollTop;

    let modeFokus = (document.activeElement === kolomNavbar);

    if (posisiScroll > 50 || modeFokus) {
        navbar.style.top = "0px";
    } else {
        navbar.style.top = "-100px";
    }
}

window.onscroll = function () {
    aturNavbar();
};

kolomNavbar.addEventListener("focus", aturNavbar);

kolomNavbar.addEventListener("blur", aturNavbar);
