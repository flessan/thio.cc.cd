---
title: "Alamat penerimaan boleh dibagikan, rahasia dompet jangan"
author:
  name: M. Thio Saputra
date: "2026-12-21"
description: "Catatan sederhana setelah menyiapkan dompet Bitcoin: memahami alamat publik, private key, seed phrase, dan batas informasi yang aman dibagikan."
image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=1600&h=840&q=85"
imageAlt: "Koin Bitcoin dari jarak dekat"
inLanguage: "id"
keywords:
  - "Bitcoin"
  - "Electrum"
  - "wallet security"
  - "private key"
  - "digital ownership"
---

<BlogCover src="https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=1600&h=840&q=85" alt="Koin Bitcoin dari jarak dekat" credit="Image via Unsplash" license-url="https://unsplash.com/license" />

# Alamat penerimaan boleh dibagikan, rahasia dompet jangan

<PostMeta date="2026-12-21" locale="id-ID"></PostMeta>
<PostTools></PostTools>

Menyiapkan dompet Bitcoin terasa sederhana sampai tiba waktunya menerima transaksi pertama. Ada alamat yang bisa disalin, ada pilihan untuk menampilkan QR, lalu muncul pertanyaan yang kelihatannya sepele: apakah alamat ini aman dibagikan ke orang lain?

Jawabannya bergantung pada bagian dompet mana yang sedang kita lihat.

## Alamat publik memang dibuat untuk dibagikan

Alamat penerimaan Bitcoin bekerja seperti tujuan pembayaran. Orang lain dapat menggunakannya untuk mengirim dana. Membagikan alamat tersebut tidak otomatis memberi mereka kemampuan untuk membelanjakan Bitcoin yang diterima.

Namun, kata *publik* bukan berarti tanpa konsekuensi privasi. Transaksi Bitcoin tercatat pada jaringan publik. Jika sebuah alamat terhubung dengan identitas seseorang, aktivitas yang berkaitan dengan alamat itu bisa lebih mudah dikaitkan dengannya.

Itulah alasan untuk tidak sembarangan memublikasikan seluruh riwayat transaksi atau menghubungkan satu alamat ke terlalu banyak identitas.

## Seed phrase dan private key adalah hal berbeda

Alamat penerimaan bukan rahasia yang memberi kendali atas dompet. Sebaliknya, private key dan seed phrase adalah informasi yang harus dijaga.

Siapa pun yang memperoleh akses ke rahasia tersebut dapat berpotensi mengendalikan dana yang terkait dengannya. Karena itu, seed phrase tidak boleh dikirim lewat chat, diunggah ke repository, dimasukkan ke formulir yang tidak dipercaya, atau disimpan di tempat yang mudah diakses orang lain.

Aku mencoba mengingat satu aturan sederhana: alamat penerimaan boleh diberikan kepada pengirim, tetapi rahasia yang memulihkan atau mengendalikan dompet tetap hanya untuk pemiliknya.

## QR dan payment URI bukan tanda keamanan

Dompet biasanya menyediakan QR code atau URI pembayaran agar alamat lebih mudah dipindai. Format itu membantu aplikasi membaca tujuan pembayaran dan informasi tambahan yang mungkin disertakan.

Tetapi, teks tambahan di dalam URI bukan mekanisme untuk menyembunyikan alamat atau melindungi private key. Sebelum mengirim dana, tetap periksa alamat dan jumlah pembayaran pada aplikasi yang digunakan.

Kemudahan menyalin tidak seharusnya menggantikan kebiasaan memeriksa.

## Memahami batasnya sebelum menerima dana

Pengalaman pertama menggunakan Electrum mengingatkanku bahwa memahami satu alamat saja belum cukup. Kita perlu tahu informasi apa yang memang dirancang untuk dibagikan, informasi mana yang memberi kendali atas dana, dan informasi mana yang dapat mengurangi privasi.

Alamat publik adalah tujuan pembayaran. Seed phrase dan private key adalah rahasia dompet. Menjaga perbedaan itu adalah langkah dasar sebelum melakukan transaksi apa pun.

<PostNav></PostNav>
