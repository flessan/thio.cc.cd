---
title: "Paket lokal belum berarti sudah terbit di AUR"
author:
  name: M. Thio Saputra
date: "2026-12-20"
description: "Catatan dari proses merapikan rilis aplikasi Linux: membedakan build lokal, PKGBUILD yang dapat direproduksi, dan publikasi paket ke AUR."
image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&h=840&q=85"
imageAlt: "Layar komputer yang menampilkan source code"
inLanguage: "id"
keywords:
  - "Arch Linux"
  - "AUR"
  - "PKGBUILD"
  - "makepkg"
  - "release workflow"
---

<BlogCover src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&h=840&q=85" alt="Layar komputer yang menampilkan source code" credit="Image via Unsplash" license-url="https://unsplash.com/license" />

# Paket lokal belum berarti sudah terbit di AUR

<PostMeta date="2026-12-20" locale="id-ID"></PostMeta>
<PostTools></PostTools>

Ada perbedaan besar antara berhasil membuat paket di komputer sendiri dan membuat aplikasi tersedia untuk pengguna Arch Linux lainnya. Keduanya berhubungan, tetapi bukan pekerjaan yang sama.

Aku kembali memikirkan hal ini ketika merapikan proses rilis **minimalist**, aplikasi task manager berbasis terminal yang sedang kukembangkan untuk Linux.

## Build dan publikasi adalah dua tahap

Perintah seperti `makepkg` digunakan untuk membangun paket dari resep yang ada di repository kerja. Hasilnya adalah berkas paket lokal yang bisa diuji dan dipasang di mesin sendiri.

AUR punya alur berbeda. Yang dipublikasikan ke sana adalah resep paket, terutama `PKGBUILD` beserta berkas pendukung yang diperlukan. Pengguna kemudian membangun paket tersebut di komputernya sendiri.

Jadi, file paket yang berhasil dibuat secara lokal bukan bukti bahwa paket sudah tersedia di AUR. Begitu pula sebuah repository yang sudah memiliki PKGBUILD belum tentu berarti proses publikasinya sudah selesai.

## Resep harus bisa dipercaya

PKGBUILD bukan sekadar skrip instalasi. Ia menjelaskan dari mana source diambil, versi mana yang digunakan, bagaimana paket dibangun, dan file apa saja yang dipasang.

Karena itu, hal-hal kecil tetap penting: sumber harus dipatok dengan benar, checksum perlu sesuai, metadata paket harus konsisten, dan proses build harus bisa diulang. Untuk paket yang ditujukan ke orang lain, menguji resep dalam lingkungan bersih juga memberi keyakinan lebih daripada hanya mengandalkan hasil build yang kebetulan sudah ada di mesin sendiri.

Proses ini sebaiknya dilakukan sebagai pengguna biasa, bukan dengan menjalankan `makepkg` menggunakan root.

## Tujuan pengguna lebih penting daripada perintah berikutnya

Ada satu pelajaran lain dari proses ini. Ketika tujuan akhirnya adalah publikasi ke AUR, terus membahas cara memasang paket lokal hanya membuat pekerjaan berputar di tempat.

Perintah bisa saja benar, tetapi tetap tidak menjawab kebutuhan. Sebelum memberi langkah teknis, aku perlu menjaga konteks: apakah sedang menguji source, membangun paket, memasangnya, atau benar-benar menerbitkannya?

Keempatnya punya hasil akhir yang berbeda.

## Rilis bukan sekadar file yang berhasil dibuat

Aku ingin proses rilis proyek Linux terasa membosankan dalam arti yang baik: versi jelas, source dapat diverifikasi, build dapat diulang, dan pengguna tidak perlu menebak apakah sebuah paket benar-benar sudah tersedia.

Membuat aplikasi bekerja di komputer sendiri adalah awal yang bagus. Membuat orang lain bisa memasangnya dengan cara yang konsisten adalah pekerjaan berikutnya.

<PostNav></PostNav>
