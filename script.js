let keranjang = []
let total = 0

function tambahProduk(){

let nama = document.getElementById("nama").value
let harga = parseInt(document.getElementById("harga").value)

if(!nama || !harga) return

keranjang.push({nama,harga})

tampilkan()

}

function tampilkan(){

let list = document.getElementById("list")
list.innerHTML=""

total = 0

keranjang.forEach((item,index)=>{

total += item.harga

list.innerHTML += `
<tr>
<td>${item.nama}</td>
<td>${item.harga}</td>
<td><button onclick="hapus(${index})">Hapus</button></td>
</tr>
`

})

document.getElementById("total").innerText = total

}

function hapus(index){

keranjang.splice(index,1)
tampilkan()

}

function bayar(){

let uang = parseInt(document.getElementById("uang").value)

let kembali = uang - total

document.getElementById("kembali").innerText = kembali

}

function printStruk(){

let struk = `
STRUK PEMBELIAN
-----------------------
`

keranjang.forEach(item=>{
struk += `${item.nama} : ${item.harga}\n`
})

struk += `
-----------------------
Total : ${total}
Terima kasih
`

let w = window.open()
w.document.write("<pre>"+struk+"</pre>")
w.print()

}