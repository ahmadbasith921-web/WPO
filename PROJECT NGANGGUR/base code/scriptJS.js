/* 60% WARNA NETRAL (BACKGROUND UTAMA) */
body {
    text-align: center;
    font-family: serif;
    background-color: #DBE3E6;
    color: #3A4F59;
    margin: 0;
    padding: 20px;
}

.logo-utama {
    display: block;
    margin: 0 auto;
    width: 250px;
    height: auto;
    object-fit: contain;
    margin-bottom: 0px;
}

#navbar {
    position: fixed;
    top: -100px;
    left: 0;
    width: 100%;
    background-color: #5C7782;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 15px 20px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
    transition: top 0.5s ease-in-out;
    z-index: 999;
    box-sizing: border-box;
    gap: 15px;
}

.logo-navbar {
    height: 40px;
}

#pencarianNavbar {
    padding: 10px 20px;
    border-radius: 25px;
    border: 2px solid #8EA6AF;
    width: 60%;
    max-width: 400px;
    outline: none;
    font-family: serif;
}

/* 30% WARNA SEKUNDER (KOTAK & STRUKTUR) */
.search-box {
    padding: 12px;
    width: 80%;
    max-width: 400px;
    font-size: 16px;
    border-radius: 8px;
    background-color: #B6C5CB;
    color: #3A4F59;
    border: 2px solid #8EA6AF;
    margin-bottom: 20px;
    outline: none;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.search-box::placeholder {
    color: #5C7782;
}

#semuaMenu {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
}

.kategori-box {
    flex: 1;
    min-width: 250px;
    background-color: #B6C5CB;
    padding: 15px;
    border-radius: 10px;
    border: 2px solid #8EA6AF;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
}

.judul-kategori {
    margin-top: 0;
    font-size: 20px;
    background-color: #8EA6AF;
    color: white;
    display: inline-block;
    padding: 5px 15px;
    border-radius: 5px;
}

.daftarMenu {
    list-style-type: none;
    padding: 0;
    margin: 0;
}

.daftarMenu li {
    background-color: #DBE3E6;
    margin-bottom: 10px;
    padding: 10px;
    border-radius: 4px;
    font-size: 16px;
    border: 1px solid #8EA6AF;
    cursor: pointer;
    opacity: 1;
    max-height: 50px;
    overflow: hidden;
    transition: all 0.4s ease-in-out;
    transform: scale(1);
}

.daftarMenu li:hover {
    background-color: #5C7782;
    color: white;
}

.daftarMenu li.hilang {
    opacity: 0;
    max-height: 0;
    padding-top: 0;
    padding-bottom: 0;
    margin-bottom: 0;
    border-color: transparent;
    transform: scale(0.8);
}

/* OVERLAY & MODE SEARCH */
.overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(58, 79, 89, 0.6);
    backdrop-filter: blur(8px);
    z-index: 10;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.5s ease, visibility 0.5s ease;
}

.area-utama {
    position: relative;
    z-index: 20;
    padding: 20px;
    border-radius: 15px;
    transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1);
}

body.mode-search .overlay {
    opacity: 1;
    visibility: visible;
}

body.mode-search .area-utama {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 90%;
    max-height: 90vh;
    overflow-y: auto;
    background-color: #DBE3E6;
    border: 3px solid #3A4F59;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.6);
}

body.mode-search h1,
body.mode-search p.deskripsi {
    opacity: 0;
    height: 0;
    overflow: hidden;
    margin: 0;
}

/* 10% WARNA AKSEN (TOMBOL INTERAKTIF)*/
.btn-tutup {
    opacity: 0;
    visibility: hidden;
    background-color: #3A4F59;
    color: white;
    border: none;
    padding: 8px 20px;
    border-radius: 5px;
    cursor: pointer;
    margin-bottom: 20px;
    font-weight: bold;
    transition: opacity 0.3s ease;
}

.btn-tutup:hover {
    background-color: #5C7782;
}

body.mode-search .btn-tutup {
    opacity: 1;
    visibility: visible;
}

.disembunyikan {
    display: none;
}

body.sedang-ngetik-search .disembunyikan {
    display: block;
}

.btn-tampil-banyak {
    cursor: pointer;
    font-weight: bold;
    background-color: #5C7782 !important;
    color: white !important;
    border: 2px dashed #3A4F59 !important;
}

.btn-tampil-banyak:hover {
    background-color: #3A4F59 !important;
}

/* SISTEM KERANJANG (TOMBOL & POP UP) */
#tombolKeranjang {
    position: fixed;
    bottom: 25px;
    right: 25px;
    z-index: 100;
    background-color: #3A4F59;
    color: white;
    border: none;
    padding: 15px 25px;
    font-size: 16px;
    font-weight: bold;
    border-radius: 30px;
    cursor: pointer;
    box-shadow: 0px 4px 12px rgba(58, 79, 89, 0.4);
    transition: transform 0.2s, background-color 0.2s;
}

#tombolKeranjang:hover {
    background-color: #5C7782;
    transform: scale(1.05);
}

#kotakPopUpKeranjang {
    position: fixed;
    bottom: 80px;
    right: 25px;
    z-index: 99;
    background-color: #DBE3E6;
    border: 2px solid #3A4F59;
    color: #3A4F59;
    border-radius: 15px;
    padding: 20px;
    box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.2);
    width: 300px;
    max-height: 60vh;
    overflow-y: auto;
    display: none;
}

/* Biar ga ada bulet disamping list */
#daftarKeranjang {
    list-style-type: none;
    padding: 0;
    margin: 15px 0;
}

#daftarKeranjang li {
    background-color: #B6C5CB;
    border: 1px solid #8EA6AF;
    margin-bottom: 8px;
    padding: 10px 15px;
    border-radius: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #3A4F59;
    font-size: 15px;
}

/* Tombol Hapus Satuan (X) */
.btn-hapus {
    background-color: #3A4F59;
    color: white;
    border: none;
    border-radius: 4px;
    padding: 2px 8px;
    cursor: pointer;
    font-weight: bold;
}

.btn-hapus:hover {
    background-color: #d9534f;
}

/* Tombol Sapu Jagat (Reset) */
#btnResetKeranjang {
    width: 100%;
    padding: 10px;
    background-color: #3A4F59;
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: bold;
    cursor: pointer;
    margin-top: 10px;
    transition: 0.2s;
}

/* Biar si tombol warnanya berubah pas di highlight sama cursor */
#btnResetKeranjang:hover {
    background-color: #d9534f;
}
