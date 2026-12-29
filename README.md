# Koko Central 2027, SK Taman Daya

Dashboard kokurikulum dengan peta sekolah 3D, pautan modul dan takwim terus dari Google Sheet. Boleh dipasang pada telefon sebagai aplikasi (PWA).

## Cara terbitkan di GitHub Pages

1. Buka https://github.com/new. Namakan repo, contohnya `koko-central`, pilih **Public**, kemudian tekan **Create repository**.
2. Tekan **uploading an existing file**. Seret **semua fail** dalam folder ini (bukan fail zip atau folder), kemudian tekan **Commit changes**.
3. Buka **Settings > Pages**. Di bawah **Branch**, pilih `main` dan `/ (root)`, kemudian tekan **Save**.
4. Tunggu beberapa minit. Alamat laman: `https://NAMA-PENGGUNA.github.io/koko-central/`

## Cara pasang pada telefon

- **Android (Chrome):** buka alamat laman, tekan menu tiga titik, kemudian **Add to Home screen** atau **Install app**.
- **iPhone (Safari):** buka alamat laman, tekan butang Share, kemudian **Add to Home Screen**.

## Takwim

Takwim dibaca terus dari Google Sheet setiap kali sistem dibuka. Sheet mesti kekal dikongsi kepada **Anyone with the link (Viewer)**.

Kekalkan baris tajuk dalam setiap tab:

| Tab | Tajuk lajur yang diperlukan |
| --- | --- |
| PERJUMPAAN | TARIKH, UNIT BERUNIFORM, KELAB PERSATUAN, SUKAN PERMAINAN |
| AKTIVITI | TARIKH, NAMA AKTIVITI, TINDAKAN UNIT |
| TAKWIM MSSD/MSSJ | KEJOHANAN, TARIKH |
| PERHIMPUNAN BULANAN | TARIKH, UNIT YANG BERTUGAS |

Bentuk tarikh yang diterima: `05/01/2027`, `12–16/04/2027`, `2–3 Februari`, `29 Mac–2 April`, `5–9 April (B12) 12–16 April (B18)`.

Tab boleh dinamakan semula, tetapi jangan padam dan cipta semula tab kerana nombor `gid` akan berubah. Tarikh tanpa tahun dianggap tahun 2027 (`TAHUN` dalam `index.html`).

Tanpa internet, sistem memaparkan takwim terakhir yang pernah dimuatkan.

## Mengubah sistem

- **Pautan modul:** cari `const MODUL` dalam `index.html`.
- **Selepas mengubah gambar, video atau ikon:** tukar `koko-central-v2` kepada `koko-central-v3` dalam `sw.js` supaya telefon mengambil fail baharu.
- **Fail khas telefon:** fail yang namanya ada `telefon` dipakai pada skrin sempit (700px ke bawah). Fail lain untuk komputer dan tablet.
