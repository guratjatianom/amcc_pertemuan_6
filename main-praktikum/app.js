import { hitungtotal } from "./utils.js";

alert("selamat datang di amcc web frontend 2025!");

const nama = prompt("Masukan nama anda : ");

const isMember = confirm("Apakah anda member Amcc?");

let namaPesanan = [];
let hargaPesanan = [];

let isNext = true;

while (isNext) {
    const pesanan = prompt(`Masukan kode pesanan : `);

    switch (pesanan) {
        case "f01":
            namaPesanan.push("Nasi Goreng");
            hargaPesanan.push(15000);
            alert("Anda memesan Nasi Goreng dengan harga Rp. 15000");
            break;
        case "f02":
            namaPesanan.push("Mie Goreng");
            hargaPesanan.push(12000);
            alert("Anda memesan Mie Goreng dengan harga Rp. 12000");
            break;
        case "f03":
            namaPesanan.push("Ayam Goreng");
            hargaPesanan.push(20000);
            alert("Anda memesan Ayam Goreng dengan harga Rp. 20000");
            break;
            default:
                alert("Kode pesanan tidak valid!");
                break;
    }
    isNext =confirm("Apakah anda ingin memesan lagi?")
}

const printRecipt = () => {
    let total = hitungtotal(hargaPesanan);
    let status = isMember ? "VIP" : "Biasa"

    console.log(`Nota`)
    console.log(`status pelanggan : ${status}`)

    if (namaPesanan.length <= 0) {
        console.log("pesanan kosong")
    } else {
        for (let i; i < namaPesanan.length; i++) {
            console.log(`${i+1}. ${namaPesanan[i]} - Rp${hargaPesanan[i]}}`)
        }
    }

    console.log(`\ntotal harga : ${total}`)
}

printRecipt()