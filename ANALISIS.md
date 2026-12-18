# Analisis Kasus: Tim dengan 15 Developer

Kondisi: 15 developer commit langsung ke `main`, tidak ada CI/CD, test coverage 25%, dan bug ditemukan di production setiap minggu.

## 1. Masalah Utama

| No  | Masalah                       | Penyebab                          | Dampak                                              |
| --- | ----------------------------- | --------------------------------- | --------------------------------------------------- |
| 1   | `main` tidak terlindungi      | Semua orang commit langsung       | Konflik merge, `main` mudah rusak                   |
| 2   | Tidak ada code review         | Tidak ada alur pull request       | Kesalahan logika lolos, pengetahuan tidak terbagi   |
| 3   | Tidak ada verifikasi otomatis | Tidak ada CI/CD                   | Build atau test yang rusak baru ketahuan belakangan |
| 4   | Coverage hanya 25%            | Menulis test belum jadi kewajiban | Regresi tidak terdeteksi, refactor berisiko         |
| 5   | Tidak ada quality gate        | Tidak ada standar minimum         | Kode apa pun bisa sampai ke production              |

**Akar masalah:** tidak ada proses integrasi kode yang terstandar. Bug mingguan di production adalah gejala dari kelima masalah di atas.

## 2. Standar yang Diterapkan Pertama

1. **Branch protection + pull request + minimal 1 reviewer.** Didahulukan karena murah, bisa aktif dalam hitungan hari, dan langsung menutup jalur masuk kode bermasalah.
2. **CI dasar (lint + test) sebagai syarat merge.** Review manusia bisa terlewat, jadi perlu pemeriksaan otomatis yang konsisten.
3. **Kenaikan coverage bertahap.** Dimulai dari modul kritis dan kode baru. Memaksa 80% langsung dari 25% akan menghambat tim dan memancing test asal-asalan.
4. **Quality gate penuh dan CD.** Diterapkan terakhir, setelah test cukup dapat dipercaya untuk menjadi dasar deploy otomatis.

## 3. Roadmap 3 Bulan

### Bulan 1: Fondasi

- [ ] Sosialisasi alur kerja baru ke seluruh tim
- [ ] Aktifkan branch protection di `main`
- [ ] Wajib PR dengan 1 approval, ukuran PR < 400 baris
- [ ] Terapkan Conventional Commits
- [ ] Setup CI dasar (lint + test)
- [ ] Ukur baseline: bug per minggu, waktu review, frekuensi `main` rusak

### Bulan 2: Peningkatan

- [ ] Coverage keseluruhan naik ke 50%
- [ ] Kode baru wajib punya coverage >= 80%
- [ ] Tambah test pada 5 modul paling kritis
- [ ] Setiap bug fix disertai regression test
- [ ] Terapkan checklist code review dan laporan coverage

### Bulan 3: Otomasi

- [ ] Coverage keseluruhan naik ke 70%
- [ ] Quality gate aktif: merge ditolak jika test gagal atau coverage turun
- [ ] CD otomatis ke staging, production dengan approval manual
- [ ] Siapkan prosedur rollback
- [ ] Retrospektif dan bandingkan metrik dengan baseline

## 4. Metrik Keberhasilan

| Metrik                         | Baseline             | Target 3 bulan             |
| ------------------------------ | -------------------- | -------------------------- |
| Test coverage                  | 25%                  | >= 70%                     |
| Bug di production              | Muncul setiap minggu | Turun >= 50% dari baseline |
| `main` rusak                   | Diukur di bulan 1    | Maksimal 1 kali per bulan  |
| Waktu code review              | Diukur di bulan 1    | < 1 hari kerja             |
| PR yang lolos CI sebelum merge | 0%                   | 100%                       |

## 5. Risiko dan Mitigasi

- **Resistensi tim:** mulai dengan 1-2 tim kecil sebagai pilot dan tunjuk champion.
- **Antrean review:** rotasi reviewer dan batasi ukuran PR.
- **Test asal-asalan demi angka coverage:** reviewer ikut memeriksa kualitas assertion.
- **Hotfix mendesak:** sediakan jalur cepat yang tetap melewati PR dan CI.
