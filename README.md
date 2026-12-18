# Standarisasi Coding - Tugas Pengujian & Integrasi

## Deskripsi

Penerapan standar pengujian (AAA, FIRST) dan integrasi kode (GitHub Actions CI) pada modul `User` dan `ShoppingCart`. Analisis kasus (Latihan 3) ada di [ANALISIS.md](ANALISIS.md).

## Teknologi

- Node.js 20
- Jest 29 (testing & coverage)
- ESLint 8 (linting)
- Prettier 3 (formatting)
- GitHub Actions (CI)

## Cara Menjalankan

```bash
npm ci
npm test
npm run test:coverage
npm run lint
npm run format:check
```

## Coverage

Statements, branches, functions, dan lines: **100%**. Batas minimum di CI: 80%.

## Struktur

- `src/` : source code
- `tests/` : unit test
- `.github/workflows/` : pipeline CI

## Author

- Nama: [Thorfinns]
- NIM: [e41212121]
