# Eko Sutriono

Portofolio React dan Vite menampilkan satu tab aktif, [Engineering](#engineering) atau [Design](#desain-dan-ilustrasi). Gambar dan font disajikan secara lokal. Situs tidak memerlukan API key.

Tautan `#engineering` dan `#design` membuka tab masing-masing. Pengunjung bisa berpindah tab dengan klik, sentuhan, tombol panah kiri atau kanan, Home, dan End. Untuk mengubah daftar keahlian, edit `skills.engineering` atau `skills.design` di `src/content.js`. Setiap kelompok berisi label Inggris dan Indonesia serta daftar alat yang digunakan.

## Menjalankan situs

Halaman utama di `/` mengikuti tema perangkat sampai pengunjung memilih tema lewat tombol di navigasi. Pilihan disimpan di browser. Atur warna lanskap malam di `src/night.css`.

Versi galeri putih ada di `/v2`. Pengunjung bisa menggeser deretan bingkai, memakai tombol panah, atau memilih bingkai untuk membuka karya. Tautan langsung `/v2#works` dan `/v2#about` membuka ruangan masing-masing. Daftar `highlights` di `src/gallery/Gallery.jsx` memilih karya pembuka dari koleksi yang sama dengan versi utama.

Gerakan pengunjung galeri menggunakan enam pose berjalan, dua pose berdiri, dan tiga sudut helm. Aset karakter dibuat dengan bantuan AI dan disimpan di `public/visitor.png` serta `public/helmets.png`. Pengaturan koordinat dan langkah ada di `src/gallery/Visitor.jsx`. Pengunjung yang mengaktifkan pengurangan gerak akan langsung melihat pose akhir.

Gunakan Node.js 20.19+ atau 22.12+ dan npm.

```sh
npm ci
npm run dev
```

Buka URL lokal dari Vite. Untuk menguji hasil produksi, jalankan `npm run build` lalu `npm run preview`. Hasil build di `dist/` dapat dipublikasikan di root domain.

## Engineering

Edit `komerceProjects` dan `otherProjects` di `src/content.js`. Setiap proyek memiliki nama, slug gambar di `public/web/`, warna latar, URL publik, serta deskripsi Inggris dan Indonesia. Properti opsional `repo` menambahkan tautan kode sumber di [GitHub Eko](https://github.com/EkoSutriono).

- Enam proyek Komerce mencakup [RajaOngkir](https://rajaongkir.com/), [Komcards](https://komcards.id/), [Komed](https://komed.id/), [Komerce Affiliate](https://www.affiliate.komerce.id/), [My Komerce](https://my.komerce.id/), dan [Komerce Collaborator](https://collaborator.komerce.id/).
- Tiga proyek lainnya mencakup [Raraysae](https://www.raraysaeidn.com/), [Lempar Koin](https://lempar-koin-fe.vercel.app/), dan [Alif Ma’luf](https://dev-alif-six.vercel.app/).

Sampul situs memakai tangkapan layar halaman publik. My Komerce dan Collaborator menampilkan halaman masuk. Sampul Raraysae menampilkan bagian utama situs klinik.

## Desain dan ilustrasi

- `campaigns` memuat tiga karya media sosial dari [Behance Eko](https://www.behance.net/ekosutriono99). Setiap sampul di `public/art/` menautkan seri lengkap di Behance.
- `drawings` memuat sembilan ilustrasi dari [portofolio terdahulu](https://github.com/EkoSutriono/my-porto) dan delapan gambar tambahan dari [Instagram Eko](https://www.instagram.com/ekosoetriono_/). Empat karya lama juga memiliki tautan unggahan Instagram.
- Untuk menambah ilustrasi, simpan gambar di `public/art/artN.jpg` lalu tambahkan nomor N, judul bahasa Inggris, judul bahasa Indonesia, serta jalur postingan Instagram jika ada. Urutan delapan gambar pertama menentukan pratinjau galeri.
- `src/Sketchbook.jsx` mendukung geser, tombol panah, dan Escape. `src/Portfolio.jsx` mengatur pratinjau hero, daftar proyek, kampanye, dan galeri.

## Profil dan tampilan

Kontak dan riwayat kerja ada di `src/content.js`. Foto dan email berasal dari portofolio terdahulu, sedangkan riwayat kerja mengacu pada [LinkedIn](https://www.linkedin.com/in/eko-sutriono/). Edit `src/main.jsx` untuk navigasi dan biografi, serta `src/style.css` untuk tampilan. Bahasa awal adalah Inggris. Pilihan pengunjung tersimpan di perangkat jika penyimpanan browser tersedia.

Ilustrasi SVG di bagian pembuka terdiri dari lanskap di `src/Garden.jsx` dan dua tautan bergambar di `src/Studio.jsx`. Komputer membuka proyek web, sedangkan buku sketsa membuka karya desain. Atur komposisi, judul melengkung, dan animasi di `src/hero.css`. Animasi mengikuti pengaturan pengurangan gerak pada perangkat. Font Titan One dan Nunito dimuat secara lokal dari Fontsource.
