# Portfolio 2025 — Dark Cinematic Theme

Website portofolio dark theme dengan vibes bold, editorial, dan cinematic.  
Built with **Next.js 14** · **Tailwind CSS** · **Framer Motion** · **Vercel**

---

## 🚀 Cara Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan development server
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## ✏️ Cara Kustomisasi

### Ganti data pribadi
Edit file `data/portfolio.ts`:
- Ganti `name`, `role`, `bio`, `email`, `socials` dengan data kamu
- Tambah/hapus project di array `projects`
- Sesuaikan `skills`, `education`, `experience`

### Ganti foto
Di `components/sections/HeroSection.tsx` dan `AboutSection.tsx`, cari komentar:
```
{/* REPLACE THIS DIV WITH: <Image src="/foto-kamu.jpg" .../> */}
```
Taruh foto kamu di folder `public/` lalu ganti div tersebut dengan komponen `<Image>`.

### Ganti foto project
Taruh gambar project di `public/projects/` (misal `project1.jpg`).  
Di `data/portfolio.ts`, path sudah di-set ke `/projects/project1.jpg` dst.  
Di `ProjectsSection.tsx`, cari komentar:
```
{/* REPLACE WITH: <Image src={project.image} fill ... /> */}
```

### Ganti nama/logo di Navbar
Di `components/Navbar.tsx`, ganti `YP` dengan inisial/logo kamu.

---

## 📁 Struktur Folder

```
portfolio/
├── app/
│   ├── globals.css       ← Global styles + animasi
│   ├── layout.tsx        ← Root layout + metadata
│   └── page.tsx          ← Halaman utama
├── components/
│   ├── Navbar.tsx        ← Navigasi sticky
│   └── sections/
│       ├── HeroSection.tsx     ← Hero fullscreen
│       ├── AboutSection.tsx    ← About + skills
│       ├── ProjectsSection.tsx ← Grid project + filter
│       └── ContactSection.tsx  ← Contact + socials
├── data/
│   └── portfolio.ts      ← ⭐ SEMUA DATA ADA DI SINI
└── public/
    └── projects/         ← Taruh gambar project di sini
```

---

## 🌐 Deploy ke Vercel

1. Push project ke GitHub
2. Buka [vercel.com](https://vercel.com) → New Project → Import repo
3. Klik Deploy — selesai! ✅

URL default: `https://nama-project.vercel.app`

---

## 🎨 Tech Stack

| Tool | Fungsi |
|------|--------|
| Next.js 14 | Framework React |
| Tailwind CSS | Styling utility-first |
| Framer Motion | Animasi (siap dipakai) |
| Google Fonts | Bebas Neue + DM Sans |
| Vercel | Hosting & deployment |

---

## 💡 Tips Belajar

- **Bebas Neue** = font display untuk judul besar (style bold/display)
- **DM Sans** = font body untuk teks konten  
- Semua warna ada di `tailwind.config.ts` — bisa diubah sesuai selera
- Efek glitch ada di `globals.css` — explore dan modifikasi!
- Framer Motion sudah di-install — bisa tambahkan animasi scroll dengan `motion.div`
