// Ambil data dari localStorage jika ada
let keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];

// Format rupiah
function formatRupiah(angka){
    return angka.toLocaleString("id-ID");
}

// Simpan ke localStorage
function simpanData(){
    localStorage.setItem("keranjang", JSON.stringify(keranjang));
}

// Tambah barang
function tambah(){

    let select = document.getElementById("namaBarang");
    let nama = select.value;
    let harga = Number(select.options[select.selectedIndex].dataset.harga);
    let jumlah = Number(document.getElementById("jumlah").value);
    let diskon = Number(document.getElementById("diskon").value) || 0;

    if(jumlah <= 0){
        alert("Jumlah tidak valid!");
        return;
    }

    let subtotal = harga * jumlah;
    let potongan = subtotal * (diskon / 100);
    let total = subtotal - potongan;

    keranjang.push({ nama, harga, jumlah, subtotal: total });

    simpanData(); // simpan data
    tampilkan();
}

// Tampilkan tabel
function tampilkan(){

    let tabel = document.getElementById("tabel");
    tabel.innerHTML = "";

    let total = 0;

    keranjang.forEach((item, index) => {
        total += item.subtotal;

        tabel.innerHTML += `
        <tr>
            <td>${index+1}</td>
            <td>${item.nama}</td>
            <td>${formatRupiah(item.harga)}</td>
            <td>${item.jumlah}</td>
            <td>${formatRupiah(item.subtotal)}</td>
            <td><button onclick="hapus(${index})">X</button></td>
        </tr>
        `;
    });

    document.getElementById("total").innerText =
        "Total: Rp " + formatRupiah(total);
}

// Hapus barang
function hapus(index){
    keranjang.splice(index, 1);
    simpanData();
    tampilkan();
}


// Cetak struk
function cetakStruk(){

    let isi = document.getElementById("isiStruk");

    isi.innerHTML = "";

    let total = 0;

    keranjang.forEach(item => {
        total += item.subtotal;

        isi.innerHTML += `
            <div style="display:flex; justify-content:space-between;">
                <span>${item.nama} x${item.jumlah}</span>
                <span>Rp ${formatRupiah(item.subtotal)}</span>
            </div>
        `;
    });

    // Tanggal
    let now = new Date();
    document.getElementById("tanggal").innerText =
        now.toLocaleString("id-ID");

    // Total
    document.getElementById("totalStruk").innerText =
        "Total: Rp " + formatRupiah(total);

    // Paksa render dulu
    setTimeout(() => {
        window.print();
    }, 600); // diperbesar biar aman
}
// Tampilkan data saat pertama load
tampilkan();