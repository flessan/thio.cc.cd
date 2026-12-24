---
title: "Panduan Lengkap Notasi Aljabar Catur (SAN)"
author:
  name: M. Thio Saputra
date: "2026-12-24"
description: "Notasi aljabar adalah sistem standar internasional untuk mencatat dan membaca setiap langkah dalam permainan catur."
image: https://www.journals.uchicago.edu/cms/10.1086/729294/asset/2b9adae5-ba81-4fb4-94dc-be70e59ed316/assets/images/medium/fg19_online.gif
imageAlt: "Lukisan para raja bermain catur."
inLanguage: "id"
keywords:
  - "catur"
  - "panduan"
  - "notasi"
  - "sistem"
  - "san"
  - "tutorial"
---

<BlogCover src="https://www.journals.uchicago.edu/cms/10.1086/729294/asset/2b9adae5-ba81-4fb4-94dc-be70e59ed316/assets/images/medium/fg19_online.gif" alt="Cover for teksreceh, a collection of Indonesian internet text styles" />

# Panduan Koordinat Papan Catur & Notasi Aljabar (SAN) untuk Pemula

<PostMeta date="2026-12-24" locale="id-ID"></PostMeta>
<PostTools></PostTools>

> [!TIP]
> Mau nyari website main catur online? bisa kesini!: [/catur](https://thio.cc.cd/catur) ♟️

---

## 📌 Ringkasan Langsung (TL;DR)

<img width="960" height="960" alt="image" src="https://github.com/user-attachments/assets/97d0708c-a9ed-4336-9ff2-7e4b684c8be8" />

<img width="903" height="885" alt="image" src="https://github.com/user-attachments/assets/5a4dd769-f680-4e9e-b08b-872eb3edfecb" />

> [!NOTE]
> Kalau di gambar kamu angka dan huruf terlihat "terbalik", **keduanya benar**: yang satu adalah **perspektif Putih**, yang satunya **perspektif Hitam**.

Standar resmi **FIDE** memakai **perspektif Putih** sebagai acuan penulisan notasi:

- lajur **a–h** dari *kiri ke kanan*;
- baris **1–8** dari *bawah ke atas*.

Dari sisi Hitam, papan memang "diputar 180°", sehingga lajur menjadi **h–a** dan baris **8–1**. Notasi yang kamu tulis di kertas **selalu memakai perspektif Putih**, apa pun warna yang sedang kamu mainkan.

---

## 1. Dua Perspektif, Satu Papan

| | Perspektif Putih (standar notasi) | Perspektif Hitam (tampilan saat bermain Hitam) |
|:---|:---|:---|
| **Lajur (*file*)** | `a → h` (kiri → kanan) | `h → a` (kiri → kanan) |
| **Baris (*rank*)** | `1 → 8` (bawah → atas) | `8 → 1` (bawah → atas) |
| **Sudut kiri-bawah** | `a1` | `h8` |
| **Sudut kanan-bawah** | `h1` | `a8` |
| **Posisi awal bidak Putih** | baris `1–2` | baris `7–8` (tampak di atas) |
| **Posisi awal bidak Hitam** | baris `7–8` | baris `1–2` (tampak di bawah) |

> [!IMPORTANT]
> **Kunci:** Kotak **a8** selalu bersebelahan langsung dengan **a1**; **h8** selalu bersebelahan dengan **h1**, hanya posisinya di layar yang bergeser. Jadi kalau di satu gambar kamu melihat "a di kanan", itu ~~salah~~ **bukan salah**; itu perspektif Hitam.

> [!TIP]
> **Aturan praktis:** Saat menulis notasi, **abaikan** dari sisi mana kamu melihat papan. Selalu tanyakan: *"Kalau saya duduk di sisi Putih, kotak ini disebut apa?"*

<details>
<summary>🧠 <strong>Latihan cepat: cek pemahaman perspektif</strong></summary>

Coba jawab tanpa melihat tabel:

- [ ] Dari sisi Hitam, kotak paling kiri-bawah adalah… (`h8`)
- [ ] Dari sisi Putih, kotak paling kanan-bawah adalah… (`h1`)
- [ ] Kotak `d5` dilihat dari sisi Hitam berada di lajur… (`e`)
- [ ] Kotak `e4` dilihat dari sisi Putih berada di baris… (`4`)

> [!NOTE]
> Jawaban ada dalam tanda kurung. Kalau semua benar, lanjut ke bagian 2. ✅

</details>

---

## 2. Nama Kotak: Lajur + Baris

Setiap kotak punya nama unik: **huruf lajur** diikuti **angka baris**.

- `e4` = lajur **e**, baris **4**.
- `Nf3` = kuda (*knight*) ke **f3**.
- `a1` = sudut kiri-bawah dari sisi Putih (kotak **gelap**).
- `h1` = sudut kanan-bawah dari sisi Putih (kotak **terang**).

> [!WARNING]
> Papan selalu diatur dengan **kotak terang di sudut kanan-bawah** masing-masing pemain. Kalau terbalik, berarti papan salah pasang!

---

## 3. Huruf Buah Catur dalam SAN

| Huruf | Buah | Catatan |
|:---:|:---|:---|
| **K** | King (Raja) | |
| **Q** | Queen (Menteri) | |
| **R** | Rook (Benteng) | |
| **B** | Bishop (Gajah) | |
| **N** | Knight (Kuda) | **N**, bukan K, karena `K` sudah dipakai Raja |
| *(tanpa huruf)* | Pawn (Bidak) | Bidak ditulis hanya dengan kotak tujuan, mis. `e4`, `d5` |

> [!NOTE]
> Bidak (*pawn*) adalah satu-satunya buah yang **tidak punya huruf** dalam SAN. Ini yang sering bikin pemula bingung: `e4` bukan berarti "raja ke e4", tapi "bidak ke e4".

---

## 4. Cara Membaca & Menulis Langkah Dasar

### 4.1 Langkah biasa (bukan makan)

**Format:** `[Huruf buah] + [kotak tujuan]`

| Notasi | Arti |
|:---|:---|
| `e4` | Bidak ke `e4` |
| `Nf3` | Kuda ke `f3` |
| `Bb5` | Gajah ke `b5` |
| `Rd1` | Benteng ke `d1` |
| `Qh5` | Menteri ke `h5` |

### 4.2 Makan (*capture*)

Sisipkan **`x`** di antara huruf buah dan kotak tujuan.

| Notasi | Arti |
|:---|:---|
| `Bxe5` | Gajah makan buah di `e5` |
| `Nxf3` | Kuda makan di `f3` |
| `Rxd1` | Benteng makan di `d1` |

**Bidak makan:** tulis **lajur asal** + `x` + **kotak tujuan**.

| Notasi | Arti |
|:---|:---|
| `exd5` | Bidak dari lajur **e** makan ke `d5` |
| `gxf3` | Bidak dari lajur **g** makan ke `f3` |
| `axb5` | Bidak dari lajur **a** makan ke `b5` |

> [!TIP]
> Hafalkan pola ini: **buah** → `x` → **tujuan** (mis. `Nxf3`), tetapi **bidak** → **lajur asal** → `x` → **tujuan** (mis. `exd5`).

### 4.3 Skak dan Skakmat

Tambahkan di **akhir** notasi:

| Simbol | Arti | Contoh |
|:---:|:---|:---|
| `+` | Skak (*check*) | `Qh5+` |
| `#` | Skakmat (*checkmate*) | `Rd8#` |

### 4.4 Rokade (*castling*)

| Notasi | Arti |
|:---|:---|
| `O-O` | Rokade sisi raja (*kingside*) |
| `O-O-O` | Rokade sisi menteri (*queenside*) |

> [!CAUTION]
> Gunakan huruf **O** (kapital "o"), **bukan angka nol** (`0`). `O-O` ✅ vs `0-0` ❌

### 4.5 Promosi

Bidak yang mencapai baris terakhir **harus** dipromosikan. Tulis `=` lalu huruf buah baru.

| Notasi | Arti |
|:---|:---|
| `e8=Q` | Bidak ke `e8`, promosi jadi Menteri |
| `dxc1=N` | Bidak dari **d** makan ke `c1`, promosi jadi Kuda |
| `e8=Q+` | Promosi + skak |

### 4.6 Dua buah sejenis bisa ke kotak yang sama (Disambiguasi)

Kalau dua benteng (atau dua kuda, dua gajah, dua menteri) sama-sama bisa ke kotak tujuan, tambahkan **asal** agar jelas.

| Situasi | Tambahkan | Contoh |
|:---|:---|:---|
| Beda lajur | **lajur asal** | `Rab1` (benteng dari lajur `a` ke `b1`) |
| Sama lajur, beda baris | **baris asal** | `R1d3` (benteng dari baris `1` ke `d3`) |
| Sama lajur & baris (sangat jarang) | **kotak asal lengkap** | `Qa3b4` |

**Prioritas:** `lajur` → `baris` → `kotak lengkap`

> [!NOTE]
> Aturan ini disebut **disambiguasi** (*disambiguation*). Semakin jarang kasusnya, semakin panjang penanda yang dibutuhkan.

---

## 5. Simbol Evaluasi & Komentar (Tambahan)

Simbol-simbol ini **tidak wajib** dalam permainan resmi, tapi sangat umum di buku, majalah, dan analisis komputer.

| Simbol | Arti |
|:---:|:---|
| `!` | Langkah bagus |
| `!!` | Langkah sangat bagus / brilian |
| `?` | Langkah buruk |
| `??` | Langkah sangat buruk / blunder |
| `!?` | Menarik |
| `?!` | Diragukan |
| `=` | Posisi seimbang |
| `±` | Putih sedikit lebih baik |
| `+-` | Putih unggul jelas |
| `-+` | Hitam unggul jelas |

> [!TIP]
> Simbol `!` dan `?` adalah **penilaian subjektif** komentator, bukan bagian dari notasi resmi FIDE. Jangan bingung kalau dua buku memberi simbol berbeda untuk langkah yang sama.

---

## 6. Contoh Praktis: Membaca Notasi dari Awal Permainan

Ambil contoh pembukaan Italia yang sangat umum:

**`1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5`**

| Langkah | Siapa | Notasi | Arti |
|:---:|:---|:---:|:---|
| 1 | Putih | `e4` | Bidak ke `e4` |
| 1 | Hitam | `e5` | Bidak ke `e5` |
| 2 | Putih | `Nf3` | Kuda ke `f3` |
| 2 | Hitam | `Nc6` | Kuda ke `c6` |
| 3 | Putih | `Bc4` | Gajah ke `c4` |
| 3 | Hitam | `Bc5` | Gajah ke `c5` |

**Cara membacanya:**

> "Putih main `e4`, Hitam `e5`; Putih `Nf3`, Hitam `Nc6`; Putih `Bc4`, Hitam `Bc5`."

Semua kotak itu **selalu mengacu ke perspektif Putih**, meskipun yang membaca sedang duduk di sisi Hitam.

```text
1. e4 e5
2. Nf3 Nc6
3. Bc4 Bc5
```

<details>
<summary>🎯 <strong>Latihan: tulis notasi dari langkah berikut</strong></summary>

1. Bidak Putih dari `d2` ke `d4` → `d4`
2. Kuda Hitam dari `g8` ke `f6` → `Nf6`
3. Gajah Putih dari `f1` makan di `b5` → `Bxb5`
4. Bidak Hitam dari `e7` makan di `d6` → `exd6`
5. Rokade pendek Putih → `O-O`
6. Bidak Putih promosi jadi Menteri di `e8` + skak → `e8=Q+`

> [!NOTE]
> Perhatikan: nomor 3 memakai `x` karena makan; nomor 4 memakai lajur asal `e` karena bidak; nomor 6 memakai `=` untuk promosi.

</details>

---

## 7. Checklist Belajar Notasi

- [x] Pahami dua perspektif papan (Putih vs Hitam)
- [x] Hafalkan huruf buah: `K Q R B N`
- [x] Bisa menulis langkah bidak (`e4`, `d5`)
- [x] Bisa menulis langkah buah (`Nf3`, `Bb5`)
- [ ] Bisa menulis langkah makan buah (`Nxf3`)
- [ ] Bisa menulis langkah makan bidak (`exd5`)
- [ ] Bisa menulis skak (`+`) dan skakmat (`#`)
- [ ] Bisa menulis rokade (`O-O`, `O-O-O`)
- [ ] Bisa menulis promosi (`e8=Q`)
- [ ] Bisa memakai disambiguasi (`Rab1`, `R1d3`)

---

## 8. Sumber Referensi Tepercaya

[^fide]: FIDE. *Appendix C. Algebraic Notation*. <https://rcc.fide.com/appendixc/>

[^wiki]: Wikipedia. *Algebraic notation (chess)*. <https://en.wikipedia.org/wiki/Algebraic_notation_(chess)>

[^chesscom]: Chess.com. *Chess Notation & Algebraic Notation*. <https://www.chess.com/terms/chess-notation>

[^cpw]: ChessProgramming.org. *Algebraic Chess Notation*. <https://www.chessprogramming.org/Algebraic_Chess_Notation>

[^cb]: ChessBase. *Commentary symbols*. <http://help.chessbase.com/Cbase/14/Eng/commentary_symbols.htm>

Daftar sumber:

1. FIDE — [Appendix C: Algebraic Notation](https://rcc.fide.com/appendixc/)[^fide]
2. Wikipedia — [Algebraic notation (chess)](https://en.wikipedia.org/wiki/Algebraic_notation_(chess))[^wiki]
3. Chess.com — [Chess Notation & Algebraic Notation](https://www.chess.com/terms/chess-notation)[^chesscom]
4. ChessProgramming.org — [Algebraic Chess Notation](https://www.chessprogramming.org/Algebraic_Chess_Notation)[^cpw]
5. ChessBase — [Commentary symbols](http://help.chessbase.com/Cbase/14/Eng/commentary_symbols.htm)[^cb]

---

> [!IMPORTANT]
> **Pesan mentor:** Jangan hafalkan semua simbol sekaligus. Mulai dari **koordinat** dan **langkah bidak/buah biasa** dulu; begitu kamu terbiasa melihat papan dari perspektif Putih, simbol `x`, `+`, `#`, `O-O`, dan `=` akan terasa alami dengan sendirinya. Selamat belajar! ♟️

> [!TIP]
> Mau nyari daftar website main catur online? bisa kesinii!: [/catur](https://thio.cc.cd/catur)

<PostNav></PostNav>
