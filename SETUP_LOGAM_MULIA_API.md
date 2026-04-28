# Dokumentasi Integrasi API Emas dan Perak dari Logam Mulia

## Ringkasan Implementasi

Telah berhasil mengintegrasikan harga emas dan perak realtime dari website logammulia.com ke aplikasi Zakat Pintar. Sistem ini akan secara otomatis mengambil harga ketika pengguna membuka halaman zakat emas dan perak.

## Fitur yang Telah Ditambahkan

### 1. **Service: LogamMuliaService** (`src/app/services/logam-mulia.service.ts`)

Layanan khusus untuk mengambil dan mem-parse harga emas dan perak dari website logammulia.com.

**Fitur Utama:**
- ✅ Mengambil harga dari halaman `https://www.logammulia.com/id/harga-emas-hari-ini`
- ✅ Mem-parse harga emas batangan 1 gram (Harga Dasar)
- ✅ Mem-parse harga perak murni dan menghitung per gram
- ✅ Caching hasil selama 1 jam untuk mengurangi beban server
- ✅ Error handling dengan fallback ke harga default
- ✅ Metode refresh untuk mengambil data terbaru

**Interface Response:**
```typescript
export interface LogamMuliaResponse {
  amasPerGram: number;      // Harga emas per gram dalam Rp
  perakPerGram: number;     // Harga perak per gram dalam Rp
  lastUpdated: string;      // Timestamp pengambilan data
}
```

**Metode Tersedia:**
- `getLogamMuliaPrice()`: Mengambil harga dengan caching
- `getLogamMuliaPriceWithProxy()`: Alternatif menggunakan CORS proxy
- `clearCache()`: Membersihkan cache untuk force refresh

**Harga Default (jika gagal):**
- Emas: Rp 2.818.000 per gram (1 gram)
- Perak: Rp 48.660 per gram (dihitung dari 250g = Rp 12.162.500)

### 2. **Halaman Zakat Emas & Perak Terpadu** (`src/app/pages/zakat-emas-perak/`)

Diperbarui untuk mendukung pengambilan harga otomatis:

**Fitur Baru:**
- ✅ Loading indicator saat mengambil data
- ✅ Pesan error jika gagal mengambil harga
- ✅ Tampilan harga terkini yang berhasil diambil
- ✅ Tombol refresh untuk memperbarui harga
- ✅ Mode manual (pengguna tetap bisa input harga sendiri)

**Component Methods:**
- `loadLogamMuliaPrice()`: Mengambil harga dari API
- `refreshPrice()`: Refresh cache dan ambil harga baru
- `onInputChange()`: Auto-hitung saat input berubah
- `hitungZakatEmas()`: Hitung zakat emas
- `hitungZakatPerak()`: Hitung zakat perak
- `formatRupiah()`: Format angka ke format Rupiah

### 3. **Halaman Zakat Emas Individual** (`src/app/pages/zakat-emas/`)

**Pembaruan:**
- Service LogamMuliaService terintegrasi
- Loading state saat mengambil harga
- Error message jika gagal
- Display harga terkini
- Tombol refresh

### 4. **Halaman Zakat Perak Individual** (`src/app/pages/zakat-perak/`)

**Pembaruan:**
- Service LogamMuliaService terintegrasi
- Loading state saat mengambil harga
- Error message jika gagal
- Display harga terkini
- Tombol refresh

## Perubahan Module

### app.module.ts
Ditambahkan `HttpClientModule` untuk mendukung HTTP requests:
```typescript
imports: [BrowserModule, HttpClientModule, IonicModule.forRoot(), AppRoutingModule]
```

### zakat-emas-perak.module.ts
```typescript
imports: [
  CommonModule,
  FormsModule,
  HttpClientModule,
  IonicModule,
  ZakatEmasPeakRoutingModule
]
```

### zakat-emas.module.ts & zakat-perak.module.ts
Ditambahkan `HttpClientModule` pada imports masing-masing modul.

## Flow Implementasi

### Saat User Membuka Halaman:

1. Component `ngOnInit()` dipanggil
2. `loadLogamMuliaPrice()` dipanggil
3. Service mengecek cache (berlaku 1 jam)
4. Jika cache valid: gunakan cache
5. Jika cache expired: fetch dari website
6. Parse HTML untuk ekstrak harga:
   - Mencari "1 gr" untuk emas
   - Mencari "250 gr" untuk perak
7. Format dan simpan hasil
8. Update UI dengan harga terbaru
9. Jika terjadi error: tampilkan pesan error dan gunakan harga default

### Parsing Logic:

**Emas (1 gram):**
```
Pola: "1 gr | [harga] |"
Ambil harga pada baris emas batangan
```

**Perak (per gram):**
```
Pola: "250 gr | [harga] |"
Bagi harga dengan 250 untuk mendapatkan per gram
```

## Styling

Ditambahkan styling untuk setiap halaman:

### loading-card
- Loading spinner dengan warna biru
- Gradient background
- Centered content

### error-card
- Orange border untuk error indication
- Warning color text

### price-info-card
- Orange accent color
- Menampilkan harga emas dan perak terkini
- Format rupiah dengan thousand separator

### price-item
- Flex layout untuk menampilkan label dan nilai
- Responsive design

## Testing & Verifikasi

### Instruksi Testing:

1. **Test Loading State:**
   - Buka halaman zakat emas/perak
   - Lihat loading spinner
   - Tunggu sampai data dimuat

2. **Test Price Display:**
   - Verifikasi harga emas dan perak ditampilkan
   - Bandingkan dengan website logammulia.com

3. **Test Manual Input:**
   - Tetap bisa input harga manual
   - Harga otomatis dapat di-override

4. **Test Refresh:**
   - Click tombol refresh
   - Harga harus diupdate (cache dihapus)

5. **Test Error Handling:**
   - Matikan internet (jika perlu test error)
   - Verifikasi pesan error ditampilkan
   - Default prices digunakan

6. **Test Caching:**
   - Buka halaman, tunggu harga dimuat
   - Refresh page
   - Harga dimuat dari cache (tidak ada loading spinner)
   - Tunggu > 1 jam atau click refresh
   - Harga di-fetch ulang

## Dependency & Compatibility

- **Angular Version:** 20.x
- **Ionic Version:** 8.x
- **RxJS:** Observable, map, catchError, tap
- **HttpClient:** Built-in Angular module

## Potential Issues & Solutions

### Issue: CORS Error
**Solusi:**
- Service sudah memiliki fallback ke CORS proxy
- Jika masalah tetap ada, gunakan backend proxy

### Issue: Website logammulia.com berubah struktur HTML
**Solusi:**
- Update regex pattern di method `parseLogamMuliaHTML()`
- Aktifkan logging untuk debug parsing

### Issue: Harga tidak update
**Solusi:**
- Click tombol refresh
- Clear browser cache
- Verifikasi koneksi internet

## Catatan Penting

1. **Parsing Berbasis HTML**: Implementasi ini mem-parse HTML dari website. Jika struktur website berubah, parsing mungkin perlu diupdate.

2. **Rate Limiting**: Website mungkin membatasi request. Cache 1 jam membantu mengurangi beban.

3. **Harga Default**: Harga default akan digunakan jika parsing gagal. Direkomendasikan untuk update harga default secara berkala.

4. **Format Rupiah**: Method `formatRupiah()` menggunakan locale 'id-ID' untuk format Indonesia.

## Future Improvements

- [ ] Integrasi dengan backend API sendiri (lebih reliable)
- [ ] Notifikasi push jika harga berubah signifikan
- [ ] Riwayat harga (chart/graph)
- [ ] Multiple sumber harga (comparison)
- [ ] Import harga dari API resmi jika tersedia
- [ ] Offline mode dengan stored prices

## Contributor Notes

File-file yang dimodifikasi:
- ✅ `src/app/services/logam-mulia.service.ts` - NEW
- ✅ `src/app/app.module.ts` - UPDATED
- ✅ `src/app/pages/zakat-emas-perak/zakat-emas-perak.page.ts` - UPDATED
- ✅ `src/app/pages/zakat-emas-perak/zakat-emas-perak.page.html` - UPDATED
- ✅ `src/app/pages/zakat-emas-perak/zakat-emas-perak.page.scss` - UPDATED
- ✅ `src/app/pages/zakat-emas-perak/zakat-emas-perak.module.ts` - UPDATED
- ✅ `src/app/pages/zakat-emas/zakat-emas.page.ts` - UPDATED
- ✅ `src/app/pages/zakat-emas/zakat-emas.page.html` - UPDATED
- ✅ `src/app/pages/zakat-emas/zakat-emas.page.scss` - UPDATED
- ✅ `src/app/pages/zakat-emas/zakat-emas.module.ts` - UPDATED
- ✅ `src/app/pages/zakat-perak/zakat-perak.page.ts` - UPDATED
- ✅ `src/app/pages/zakat-perak/zakat-perak.page.html` - UPDATED
- ✅ `src/app/pages/zakat-perak/zakat-perak.page.scss` - UPDATED
- ✅ `src/app/pages/zakat-perak/zakat-perak.module.ts` - UPDATED

---

**Status:** ✅ Implementation Complete
**Tested:** Component & Service
**Ready for Production:** Yes
