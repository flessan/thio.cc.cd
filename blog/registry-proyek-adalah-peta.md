---
title: "Registry proyek seharusnya menjadi peta, bukan kuburan repository"
author:
  name: M. Thio Saputra
date: "2026-12-22"
description: "Catatan tentang membuat katalog proyek yang membantu menemukan apa yang sedang dibangun, mana yang aktif, dan ke mana harus melangkah berikutnya."
image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&h=840&q=85"
imageAlt: "Jaringan titik yang saling terhubung pada peta digital"
inLanguage: "id"
keywords:
  - "project registry"
  - "open source"
  - "documentation"
  - "project management"
  - "developer workflow"
---

<BlogCover src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&h=840&q=85" alt="Jaringan titik yang saling terhubung pada peta digital" credit="Image via Unsplash" license-url="https://unsplash.com/license" />

# Registry proyek seharusnya menjadi peta, bukan kuburan repository

<PostMeta date="2026-12-22" locale="id-ID"></PostMeta>
<PostTools></PostTools>

Semakin banyak proyek yang dibuat, semakin mudah lupa alasan sebuah repository pernah dimulai.

Nama repo mungkin masih ada. Source code masih bisa dibuka. Tetapi tanpa konteks, kita harus menebak lagi: proyek ini sebenarnya untuk apa, apakah masih aktif, dan apa langkah berikutnya?

Di situlah sebuah registry proyek bisa berguna. Bukan sebagai daftar panjang tautan, melainkan sebagai peta kecil dari pekerjaan yang sedang berjalan.

## Satu baris harus menjawab pertanyaan penting

Katalog yang baik tidak perlu menampilkan semua detail teknis di halaman pertama. Ia cukup memberi informasi yang membantu seseorang memutuskan apa yang perlu dibuka.

Nama dan tujuan proyek menjelaskan identitasnya. Status memberi tahu apakah ia masih aktif, sedang dirawat, atau sudah diarsipkan. Tautan repository membawa pembaca ke source, sedangkan tautan deployment menunjukkan hasil yang bisa dicoba jika memang tersedia.

Informasi semacam ini lebih berguna daripada sekadar menumpuk badge dan statistik yang tidak menjelaskan keadaan proyek.

## Status harus jujur

Proyek yang punya repository belum tentu punya produk yang siap digunakan. Proyek dengan deployment belum tentu sedang aktif dikembangkan. Sebuah eksperimen juga tidak harus dipaksa terlihat seperti produk stabil.

Karena itu, status sebaiknya menggambarkan kenyataan: ide, eksperimen, aktif, maintenance, atau archived. Label tersebut bukan penilaian kualitas. Ia membantu mengatur ekspektasi orang yang melihatnya.

Registry yang jujur juga tidak menyamarkan pekerjaan yang belum selesai. Justru informasi itu membuat daftar lebih berguna.

## Hindari membuat metadata menjadi pekerjaan baru

Ada risiko ketika katalog dibuat terlalu rumit: merawat katalog bisa menjadi proyek tersendiri. Setiap pembaruan source mengharuskan seseorang mengubah banyak informasi di tempat lain.

Aku lebih memilih metadata yang sedikit, konsisten, dan mudah diperbarui. Informasi yang bisa dibaca dari repository sebaiknya tidak perlu diketik ulang tanpa alasan. Bagian manual cukup untuk konteks yang tidak bisa disimpulkan dari source, seperti tujuan proyek, status, dan catatan singkat.

Dengan begitu, registry tetap membantu tanpa menciptakan pekerjaan administrasi yang tidak perlu.

## Peta yang baik membantumu kembali bekerja

Tujuan akhirnya sederhana: ketika membuka registry setelah beberapa hari atau beberapa minggu, kita tidak perlu mengingat semuanya dari nol.

Kita bisa melihat proyek mana yang perlu dilanjutkan, mana yang cukup disimpan, dan mana yang sudah selesai untuk saat ini. Daftar itu bukan tempat menyimpan semua ide selamanya. Ia adalah cara menjaga arah agar pekerjaan yang banyak tetap bisa ditemukan kembali.

<PostNav></PostNav>
