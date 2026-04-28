# 📊 Database Profile System - Dokumentasi Lengkap

## 🎯 Ringkasan Sistem

Sistem ini menyediakan solusi database complte untuk mengelola profil pengguna di aplikasi ZakatPintar dengan fitur **persistent storage** menggunakan localStorage browser. Semua data yang tersimpan tidak akan hilang meski aplikasi ditutup.

---

## 📁 Struktur File

```
src/app/
├── auth/
│   ├── models/
│   │   └── profile.model.ts          # Interface & model profile
│   ├── services/
│   │   └── profile.service.ts        # Service untuk CRUD profile
│   ├── login/
│   │   └── login.page.ts             # Login integration
│   ├── register/
│   │   └── register.page.ts          # Register integration
├── pages/
│   ├── profile-detail/
│   │   └── profile-detail.page.ts    # Menampilkan detail profile
│   └── profile-edit/
│       └── profile-edit.page.ts      # Edit profile
```

---

## 📝 Model Profile

File: [profile.model.ts](src/app/auth/models/profile.model.ts)

### Interface `Profile`
```typescript
interface Profile {
  id?: string;              // ID unik profil
  userId?: string;          // User ID
  fullName: string;         // Nama lengkap
  email: string;           // Email
  phone?: string;          // Nomor telepon
  address?: string;        // Alamat
  photoUrl?: string;       // URL foto profil
  dateOfBirth?: string;    // Tanggal lahir
  gender?: string;         // Jenis kelamin
  occupation?: string;     // Pekerjaan
  maritalStatus?: string;  // Status pernikahan
  bio?: string;            // Biodata singkat
  createdAt?: Date;        // Waktu pembuatan
  updatedAt?: Date;        // Waktu pembaruan terakhir
}
```

---

## 🔧 ProfileService

File: [profile.service.ts](src/app/auth/services/profile.service.ts)

### Metode Utama

#### 1. **Register Profile** - CREATE
```typescript
registerProfile(input: RegisterProfileInput): Observable<ProfileResponse>
```
**Kegunaan:** Membuat profil baru saat registrasi
**Parameter:**
- `fullName`: Nama lengkap pengguna
- `email`: Email (harus unik)
- `password`: Password (opsional untuk penyimpanan)
- `phone`: Nomor telepon (opsional)

**Contoh Penggunaan:**
```typescript
this.profileService.registerProfile({
  fullName: 'John Doe',
  email: 'john@example.com',
  password: 'password123',
  phone: '08123456789'
}).subscribe(response => {
  if (response.success) {
    console.log('Registrasi berhasil!', response.data);
  }
});
```

#### 2. **Get Current Profile** - READ
```typescript
getCurrentProfile(): Profile | null
```
**Kegunaan:** Ambil profil pengguna yang sedang login
**Return:** Profil saat ini atau null jika tidak ada

**Contoh Penggunaan:**
```typescript
const currentProfile = this.profileService.getCurrentProfile();
console.log(currentProfile?.fullName);
```

#### 3. **Get Profile By Email** - READ
```typescript
getProfileByEmail(email: string): Profile | null
```
**Kegunaan:** Cari profil berdasarkan email
**Contoh Penggunaan:**
```typescript
const profile = this.profileService.getProfileByEmail('john@example.com');
```

#### 4. **Get All Profiles** - READ
```typescript
getAllProfiles(): Profile[]
```
**Kegunaan:** Ambil semua profil yang tersimpan
**Contoh Penggunaan:**
```typescript
const allProfiles = this.profileService.getAllProfiles();
console.log(allProfiles.length); // Jumlah pengguna terdaftar
```

#### 5. **Update Profile** - UPDATE
```typescript
updateProfile(id: string, input: UpdateProfileInput): Observable<ProfileResponse>
```
**Kegunaan:** Update data profil spesifik
**Parameter:**
- `id`: ID profil yang akan diupdate
- `input`: Data yang akan diupdate

**Contoh Penggunaan:**
```typescript
this.profileService.updateProfile('profile_1', {
  fullName: 'John Doe Updated',
  phone: '08987654321',
  address: 'Jl. Merdeka No. 1, Jakarta'
}).subscribe(response => {
  if (response.success) {
    console.log('Profile diperbarui!');
  }
});
```

#### 6. **Update Current Profile** - UPDATE
```typescript
updateCurrentProfile(input: UpdateProfileInput): Observable<ProfileResponse>
```
**Kegunaan:** Update profil pengguna yang sedang login
**Contoh Penggunaan:**
```typescript
this.profileService.updateCurrentProfile({
  phone: '08123456789',
  address: 'Alamat baru'
}).subscribe(response => {
  if (response.success) {
    console.log('Profil Anda berhasil diperbarui!');
  }
});
```

#### 7. **Delete Profile** - DELETE
```typescript
deleteProfile(id: string): Observable<ProfileResponse>
```
**Kegunaan:** Hapus profil pengguna
**Contoh Penggunaan:**
```typescript
this.profileService.deleteProfile('profile_1').subscribe(response => {
  if (response.success) {
    console.log('Profil berhasil dihapus!');
  }
});
```

#### 8. **Set Current Profile**
```typescript
setCurrentProfile(profile: Profile): void
```
**Kegunaan:** Set profil sebagai profil yang sedang aktif
**Contoh Penggunaan:**
```typescript
const profile: Profile = { ... };
this.profileService.setCurrentProfile(profile);
```

#### 9. **Login With Email**
```typescript
loginWithEmail(email: string): Observable<ProfileResponse>
```
**Kegunaan:** Login mencari profil berdasarkan email dan set sebagai current
**Contoh Penggunaan:**
```typescript
this.profileService.loginWithEmail('john@example.com').subscribe(response => {
  if (response.success) {
    console.log('Login berhasil!');
    this.router.navigate(['/home']);
  }
});
```

#### 10. **Logout**
```typescript
logout(): void
```
**Kegunaan:** Logout pengguna dan bersihkan profil saat ini
**Contoh Penggunaan:**
```typescript
this.profileService.logout();
this.router.navigate(['/login']);
```

---

## 📱 Integrasi dengan Halaman

### 📄 Register Page
File: [register.page.ts](src/app/auth/register/register.page.ts)

Ketika pengguna register:
1. Data divalidasi
2. `profileService.registerProfile()` dipanggil
3. Profil baru disimpan ke localStorage
4. User diarahkan ke login page

### 🔐 Login Page
File: [login.page.ts](src/app/auth/login/login.page.ts)

Ketika pengguna login:
1. Email divalidasi
2. `profileService.loginWithEmail()` dipanggil
3. Profil dimuat dan set sebagai current profile
4. User diarahkan ke home page

### 👤 Profile Detail Page
File: [profile-detail.page.ts](src/app/pages/profile-detail/profile-detail.page.ts)

Menampilkan informasi profil:
1. Load profil saat ini menggunakan `getCurrentProfile()`
2. Tampilkan data profil
3. Tombol "Edit" membuka profile-edit page

### ✏️ Profile Edit Page
File: [profile-edit.page.ts](src/app/pages/profile-edit/profile-edit.page.ts)

Untuk mengedit profil:
1. Load profil saat ini
2. User mengisi form dengan data baru
3. Klik "Simpan"
4. `profileService.updateProfile()` dipanggil
5. Data diperbarui dan disimpan ke localStorage
6. User diarahkan kembali ke profile-detail page

---

## 💾 Penyimpanan Data

### LocalStorage Keys

```typescript
// Profil yang sedang aktif
'userProfile'            // Profile object
'allProfiles'            // Array semua profile
'profileIdCounter'       // Counter untuk ID profil
```

### Contoh Data di localStorage

```json
{
  "userProfile": {
    "id": "profile_1",
    "userId": "user_1234567890_abcdef",
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "08123456789",
    "address": "Jl. Merdeka No. 1",
    "photoUrl": "data:image/jpeg;base64,...",
    "gender": "male",
    "occupation": "Developer",
    "maritalStatus": "married",
    "dateOfBirth": "1990-01-01",
    "bio": "I'm a developer",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-16T15:45:30.000Z"
  },
  "allProfiles": [
    { "id": "profile_1", ... },
    { "id": "profile_2", ... }
  ]
}
```

---

## 🔄 Flow Diagram

### Register & Login Flow
```
┌─────────────┐
│  Register   │
└──────┬──────┘
       │ Input: fullName, email, password
       ▼
┌──────────────────────────────────┐
│ profileService.registerProfile() │
└────────────┬─────────────────────┘
             │ Validasi & simpan ke localStorage
             ▼
      ┌──────────────┐
      │ Disimpan OK? │
      └──────┬───────┘
             │
    ┌────────┴────────┐
    │ YES            NO│
    ▼                 ▼
┌──────────┐    ┌──────────┐
│Navigate  │    │Show Error│
│to Login  │    └──────────┘
└──────────┘

┌─────────┐
│  Login  │
└────┬────┘
     │ Input: email, password
     ▼
┌────────────────────────────────┐
│ profileService.loginWithEmail()│
└────────┬─────────────────────┘
         │ Cari di localStorage
         ▼
    ┌──────────────┐
    │Found Profile?│
    └────┬───────┬─┘
         │      NO
    YES  ▼       ▼
   ┌──────┐  ┌──────────┐
   │Login │  │Show Error│
   │OK    │  │Not Found │
   └──────┘  └──────────┘
```

### Edit Profile Flow
```
┌────────────────┐
│ Edit Profile   │
└────────┬───────┘
         │ User mengubah data
         ▼
┌─────────────────────┐
│ User klik "Simpan"  │
└────────┬────────────┘
         │
         ▼
┌────────────────────────────────┐
│ profileService.updateProfile() │
└────────┬─────────────────────┘
         │ Update di localStorage
         ▼
   ┌──────────────┐
   │Update OK?    │
   └───┬──────┬───┘
  YES  │      │ NO
       ▼      ▼
   ┌────┐  ┌──────────┐
   │ OK │  │Show Error│
   └────┘  └──────────┘
```

---

## ⚙️ Konfigurasi Observable

### Observable untuk Current Profile
```typescript
this.profileService.currentProfile$.subscribe(profile => {
  console.log('Current profile berubah:', profile);
});
```

### Observable untuk All Profiles
```typescript
this.profileService.allProfiles$.subscribe(profiles => {
  console.log('Total profil:', profiles.length);
});
```

---

## 🧪 Testing

### Test Register
```typescript
it('should register a new profile', (done) => {
  this.profileService.registerProfile({
    fullName: 'Test User',
    email: 'test@example.com'
  }).subscribe(response => {
    expect(response.success).toBe(true);
    expect(response.data?.id).toBeDefined();
    done();
  });
});
```

### Test Update
```typescript
it('should update profile', (done) => {
  const profile = this.profileService.getCurrentProfile();
  if (profile?.id) {
    this.profileService.updateProfile(profile.id, {
      phone: '081234567890'
    }).subscribe(response => {
      expect(response.success).toBe(true);
      done();
    });
  }
});
```

---

## 🐛 Troubleshooting

### Problem: Data tidak tersimpan
**Solution:**
- Check browser localStorage (DevTools > Application > LocalStorage)
- Pastikan tidak ada pembatasan kapasitas storage
- Clear LocalStorage dan coba lagi

### Problem: Profil tidak ditemukan saat login
**Solution:**
- Pastikan email sudah terdaftar
- Check case sensitivity (gunakan `.toLowerCase()`)
- Verify data di localStorage

### Problem: Form tidak ter-update
**Solution:**
- Pastikan `getCurrentProfile()` mengembalikan data
- Check binding di template
- Use `*ngIf` untuk conditional rendering

---

## 📚 Referensi Additional

- [LocalStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Angular Services](https://angular.io/guide/creating-injectable-service)
- [RxJS Observables](https://rxjs.dev/guide/observable)
- [Ionic Storage](https://ionicframework.com/docs/angular/storage) (untuk produksi di mobile)

---

## 🚀 Next Steps

Untuk production, pertimbangkan:
1. **Backend API**: Ganti localStorage dengan API backend
2. **Database**: Gunakan Firebase, MongoDB, atau PostgreSQL
3. **Ionic Storage**: Gunakan `@ionic/storage` untuk enkripsi
4. **Image Upload**: Implementasi foto profil di server
5. **Sync**: Sinkronisasi data dengan backend

---

## 📞 Support

Untuk pertanyaan atau masalah, check:
- File source code di [profile.service.ts](src/app/auth/services/profile.service.ts)
- Browser console untuk error messages
- Network tab untuk API calls (untuk implementasi backend)
