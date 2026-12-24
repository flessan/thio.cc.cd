---
title: "Template yang belum siap bukan template"
author:
  name: M. Thio Saputra
date: "2026-12-13"
description: "Tentang memisahkan repository dasar yang reusable dari instance pribadi yang akan dideploy, tanpa mengunci template terlalu cepat."
image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&h=840&q=85"
imageAlt: "Workspace developer dengan laptop dan editor kode"
inLanguage: "id"
keywords:
  - "GitHub template"
  - "Cloudflare Pages"
  - "deployment"
  - "open source"
  - "project structure"
---

<BlogCover src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&h=840&q=85" alt="Workspace developer dengan laptop dan editor kode" credit="Image via Unsplash" license-url="https://unsplash.com/license" />

# Template yang belum siap bukan template

<PostMeta date="2026-12-13" locale="id-ID"></PostMeta>
<PostTools></PostTools>

Ada perbedaan antara repository yang berhasil dipakai untuk satu deployment dan repository yang siap dipakai orang lain sebagai titik awal.

Yang pertama hanya perlu bekerja untuk satu kebutuhan. Yang kedua perlu menjelaskan dirinya sendiri, punya konfigurasi yang aman untuk disalin, dan tidak membawa asumsi pribadi ke setiap proyek baru.

Perbedaan itu terasa saat menyiapkan repository untuk tool streaming kecil yang ingin kupakai sendiri, tetapi juga berpotensi dijadikan template.

## Jangan buru-buru menyalakan status template

Mengaktifkan fitur GitHub Template Repository memang mudah. Namun, tombol itu bukan proses penyiapan.

Sebelum repository layak disalin, struktur proyek, cara konfigurasi, kebutuhan environment variable, dan langkah deployment harus cukup jelas. Rahasia deployment tidak boleh tertinggal di source. Nilai khusus untuk satu domain sebaiknya tidak menjadi default yang diam-diam ikut tersalin ke pengguna lain.

Template juga membutuhkan jalur awal yang bisa diikuti. Pengguna perlu tahu cara memasang dependency, menjalankan proyek secara lokal, mengatur konfigurasi, dan melakukan deployment pertama.

Kalau semua itu masih berubah, menunggu justru lebih sehat daripada menyebut sesuatu sebagai template terlalu awal.

## Pisahkan fondasi dan instance pribadi

Salah satu pendekatan yang lebih mudah dirawat adalah mempertahankan repository dasar untuk versi reusable, lalu membuat repository pribadi untuk deployment milik sendiri.

Repository dasar berisi fitur umum dan dokumentasi. Instance pribadi menampung pilihan domain, konfigurasi deployment, dan penyesuaian yang memang hanya berlaku untuk satu penggunaan.

Dengan pemisahan itu, perubahan pada template tidak otomatis mengacaukan konfigurasi produksi pribadi. Sebaliknya, perbaikan yang sudah matang bisa dipindahkan kembali ke fondasi tanpa membawa semua detail deployment.

## Pilih infrastruktur setelah kebutuhan jelas

Hal yang sama berlaku untuk hosting. Memulai dari layanan paling sederhana yang memenuhi kebutuhan lebih baik daripada menambahkan komponen hanya karena terlihat lebih fleksibel.

Cloudflare Pages bisa menjadi titik awal untuk situs statis dan alur deployment berbasis Git. Fungsi server-side atau Worker bisa ditambahkan ketika ada kebutuhan nyata seperti state bersama, endpoint khusus, atau proses yang tidak cocok ditangani oleh halaman statis saja.

Keputusan infrastrukturnya harus mengikuti tanggung jawab aplikasi, bukan sebaliknya.

## Reusable berarti dapat dipahami

Aku ingin template yang bisa disalin tanpa perlu seseorang menjelaskan semua rahasia kecil di baliknya. Repository seperti itu seharusnya memberi petunjuk yang cukup, memiliki batas konfigurasi yang jelas, dan tidak mengharuskan pengguna menebak bagian mana yang harus diganti.

Sampai standar itu terpenuhi, repository pribadi tetap bisa berjalan seperti biasa. Status template bisa menunggu.

<PostNav></PostNav>
