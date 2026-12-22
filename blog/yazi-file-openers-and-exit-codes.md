---
title: "Yazi, tombol buka, dan arti exit code 127"
author:
  name: M. Thio Saputra
date: "2026-12-11"
description: "Catatan membedakan aturan opener di Yazi, asosiasi MIME Linux, dan perintah yang benar-benar tersedia di PATH saat file dibuka."
image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=1600&h=840&q=85"
imageAlt: "Terminal Linux yang menampilkan perintah"
inLanguage: "id"
keywords:
  - "Yazi"
  - "Linux"
  - "MIME"
  - "file associations"
  - "terminal"
---

<BlogCover src="https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=1600&h=840&q=85" alt="Terminal Linux yang menampilkan perintah" credit="Image via Unsplash" license-url="https://unsplash.com/license" />

# Yazi, tombol buka, dan arti exit code 127

<PostMeta date="2026-12-11" locale="id-ID"></PostMeta>
<PostTools></PostTools>

File manager seharusnya membuat satu hal terasa sederhana: pilih file, tekan Enter, lalu file terbuka di aplikasi yang tepat.

Ketika Yazi justru menampilkan `code: 127`, masalahnya belum tentu ada pada file tersebut. Pesan seperti ini biasanya mengarah ke perintah yang tidak ditemukan oleh shell atau proses yang dipanggil. Artinya, kita perlu mencari tahu *perintah apa* yang sedang dijalankan sebelum menyalahkan file manager-nya.

## Ada dua lapisan yang sering tertukar

Yazi memiliki aturan opener sendiri. Aturan itu menentukan program atau perintah yang dipakai untuk membuka jenis file tertentu. Sementara itu, desktop Linux juga punya asosiasi MIME yang menentukan aplikasi default untuk sebuah tipe file.

Keduanya bisa bekerja bersama, tetapi tidak selalu identik. Mengubah aplikasi default di desktop tidak otomatis memperbaiki aturan opener Yazi yang masih memanggil command lama. Sebaliknya, mengubah opener Yazi tidak harus mengubah aplikasi default untuk seluruh sistem.

Karena itu, langkah pertama adalah memeriksa konfigurasi opener yang benar-benar digunakan Yazi, bukan menambahkan daftar aplikasi secara acak.

## Exit code memberi petunjuk, bukan diagnosis lengkap

Kode 127 umumnya berarti command tidak ditemukan. Nama program bisa salah, aplikasi belum terpasang, executable tidak ada di PATH, atau konfigurasi memanggil wrapper yang sudah tidak tersedia.

Cara paling langsung untuk mempersempit masalah adalah menjalankan command opener itu sendiri dari terminal. Kalau command yang sama gagal di luar Yazi, kita sudah tahu bahwa sumber masalahnya bukan navigasi file manager.

Pemeriksaan ini juga membantu membedakan masalah command dari masalah asosiasi file. Satu aplikasi bisa saja terpasang, tetapi nama executable yang digunakan konfigurasi berbeda dari nama paketnya.

## Konfigurasi harus sesuai dengan aplikasi nyata

Aku lebih suka satu aturan yang jelas daripada banyak fallback yang sulit dipahami. Editor kode sebaiknya membuka file source, image viewer membuka gambar, dan aplikasi dokumen menangani format dokumen. Untuk tipe yang tidak dikenali, sistem bisa tetap menyediakan opener umum.

Yang penting, command tersebut benar-benar tersedia di mesin pengguna. Konfigurasi yang terlihat benar di repository belum tentu cocok dengan semua instalasi Linux, terutama ketika nama paket, executable, dan desktop environment berbeda.

## Buat alurnya dapat ditebak

File manager adalah salah satu tempat di mana kebiasaan pengguna terbentuk. Kalau Enter terkadang membuka aplikasi, terkadang gagal dengan kode misterius, dan terkadang melakukan sesuatu yang berbeda, rasa percaya pada antarmuka cepat hilang.

Maka targetnya bukan membuat konfigurasi paling panjang. Targetnya adalah memastikan setiap file punya jalur pembukaan yang masuk akal, command-nya tersedia, dan kegagalan memberi petunjuk yang bisa ditindaklanjuti.

<PostNav></PostNav>
