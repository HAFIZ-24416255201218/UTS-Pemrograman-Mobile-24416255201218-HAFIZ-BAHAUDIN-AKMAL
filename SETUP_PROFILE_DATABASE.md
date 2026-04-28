# 🚀 Setup & Integration Guide - Profile Database System

## ✅ Checklist Integrasi

- [x] File `profile.model.ts` dibuat di `src/app/auth/models/`
- [x] File `profile.service.ts` dibuat di `src/app/auth/services/`
- [x] `profile-detail.page.ts` diupdate
- [x] `profile-edit.page.ts` diupdate
- [x] `register.page.ts` diupdate
- [x] `login.page.ts` diupdate

---

## 📋 Step-by-Step Setup

### Step 1: Verify File Structure
```bash
src/app/auth/
├── models/
│   └── profile.model.ts          ✓
├── services/
│   ├── auth.service.ts
│   ├── google-user.service.ts
│   └── profile.service.ts        ✓
├── login/
│   ├── login.page.ts             ✓
│   └── ...
├── register/
│   ├── register.page.ts          ✓
│   └── ...

src/app/pages/
├── profile-detail/
│   ├── profile-detail.page.ts    ✓
│   └── ...
└── profile-edit/
    ├── profile-edit.page.ts      ✓
    └── ...
```

### Step 2: Ensure Models Directory Exists
Jika folder `models` belum ada di `src/app/auth/`:
```bash
mkdir src/app/auth/models
```

### Step 3: Import ProfileService di Modules
Tambahkan provider di module files:

**login.module.ts:**
```typescript
import { ProfileService } from '../../auth/services/profile.service';

@NgModule({
  providers: [ProfileService]
})
export class LoginModule { }
```

**register.module.ts:**
```typescript
import { ProfileService } from '../../auth/services/profile.service';

@NgModule({
  providers: [ProfileService]
})
export class RegisterModule { }
```

**profile-detail.module.ts:**
```typescript
import { ProfileService } from '../../auth/services/profile.service';

@NgModule({
  providers: [ProfileService]
})
export class ProfileDetailModule { }
```

**profile-edit.module.ts:**
```typescript
import { ProfileService } from '../../auth/services/profile.service';

@NgModule({
  providers: [ProfileService]
})
export class ProfileEditModule { }
```

---

## 🧪 Testing Guide

### Test 1: Register User
1. Navigate ke `/register`
2. Isi form:
   - Full Name: "John Doe"
   - Email: "john@example.com"
   - Password: "test123"
   - Confirm Password: "test123"
3. Klik "Register"
4. **Expected**: Pesan sukses dan navigasi ke login

**Verify di DevTools → Application → LocalStorage:**
```json
{
  "allProfiles": [
    {
      "id": "profile_1",
      "userId": "user_...",
      "fullName": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-16T10:30:00.000Z"
    }
  ]
}
```

### Test 2: Login User
1. Navigate ke `/login`
2. Isi form:
   - Email: "john@example.com"
   - Password: "test123"
3. Klik "Login"
4. **Expected**: Masuk ke home page, profil ter-set

**Verify di DevTools → Application → LocalStorage:**
```json
{
  "userProfile": {
    "id": "profile_1",
    "fullName": "John Doe",
    "email": "john@example.com",
    ...
  },
  "isLoggedIn": "true"
}
```

### Test 3: View Profile Detail
1. Login dengan user
2. Navigate ke `/profile-detail`
3. **Expected**: Tampil semua data profil (nama, email, dll)

### Test 4: Edit Profile
1. Di halaman profile detail, klik "Edit"
2. Navigate ke `/profile-edit`
3. Update fields (phone, address, dll)
4. Klik "Simpan"
5. **Expected**: 
   - Pesan sukses
   - Navigasi kembali ke profile-detail
   - Data terupdate

**Verify di localStorage:**
- Field yang diupdate sudah berubah
- Field `updatedAt` diupdate

### Test 5: Data Persistence
1. Sudah login dan edit profil
2. Close browser tab (bukan clear cache)
3. Buka aplikasi lagi
4. Navigate ke `/profile-detail`
5. **Expected**: Data masih ada dan sesuai yang disimpan

### Test 6: Multiple Users
1. Login user1, buat profil
2. Logout
3. Register user2 (email baru)
4. Login user2
5. Navigate ke profile-detail
6. **Expected**: Tampil data user2, bukan user1

**Verify di localStorage:**
```json
{
  "userProfile": { // Current: user2
    "email": "user2@example.com"
  },
  "allProfiles": [ // ABC: user1 dan user2
    { "email": "user1@example.com" },
    { "email": "user2@example.com" }
  ]
}
```

### Test 7: Duplicate Email Prevention
1. Register user dengan email: "test@example.com"
2. Register lagi dengan email yang sama
3. **Expected**: Pesan error "Email sudah terdaftar!"

### Test 8: Form Validation
1. Navigate ke `/register`
2. Biarkan semua field kosong, klik register
3. **Expected**: Toast error "Semua field harus diisi!"

4. Isi password 5 karakter, klik register
5. **Expected**: Toast error "Password minimal 6 karakter!"

6. Password dan confirm password tidak cocok
7. **Expected**: Toast error "Password tidak cocok!"

### Test 9: Browser Storage Limit
LocalStorage biasanya support 5-10MB per domain.

**Cara test:**
```javascript
// Di browser console
let totalSize = 0;
for (let key in localStorage) {
  if (localStorage.hasOwnProperty(key)) {
    totalSize += localStorage[key].length + key.length;
  }
}
console.log('LocalStorage size:', (totalSize / 1024).toFixed(2) + ' KB');
```

---

## 🔍 Debugging Guide

### Issue: Data Tidak Tersimpan

**Check 1: LocalStorage Enabled?**
```javascript
try {
  localStorage.setItem('test', 'value');
  localStorage.removeItem('test');
  console.log('✅ LocalStorage aktif');
} catch(e) {
  console.log('❌ LocalStorage tidak aktif:', e);
}
```

**Check 2: Verify Data di Console:**
```javascript
console.log('Current Profile:', localStorage.getItem('userProfile'));
console.log('All Profiles:', localStorage.getItem('allProfiles'));
```

**Check 3: Check Browser Settings:**
- Pastikan tidak dalam Private/Incognito mode
- Check if 3rd party cookies disabled
- Clear cache and try again

### Issue: Update Tidak Reflect

**Check:**
```javascript
// Di profile-detail component
ngOnInit() {
  // Tambahkan untuk debugging
  console.log('Profile Loaded:', this.profileService.getCurrentProfile());
}
```

**Solution:**
- Pastikan observable subscribed dengan baik
- Gunakan Angular Change Detection: `this.cdr.detectChanges();`

### Issue: Photo Upload Tidak Bekerja

**Check File Size:**
```javascript
// Di profile-edit.page.ts
const file = event.target.files[0];
console.log('File size:', file.size, 'bytes');
console.log('Max size:', 5 * 1024 * 1024, 'bytes');
```

**Make sure:**
- File size < 5MB (default limit)
- File format adalah image (jpg, png, gif, webp)

---

## 📊 Monitoring & Analytics

### View All Stored Profiles
```typescript
// Di any component
import { ProfileService } from '../../auth/services/profile.service';

export class DebugComponent {
  constructor(private profileService: ProfileService) {
    console.table(this.profileService.getAllProfiles());
  }
}
```

### Monitor Current User Changes
```typescript
export class ProfileDetailPage {
  constructor(private profileService: ProfileService) {
    this.profileService.currentProfile$.subscribe(profile => {
      console.log('🔔 Current user changed:', profile?.fullName);
    });
  }
}
```

### Export Profile Data
```typescript
// Debug function
exportProfilesAsJSON() {
  const profiles = this.profileService.getAllProfiles();
  const dataStr = JSON.stringify(profiles, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'profiles_backup.json';
  link.click();
}
```

---

## 🔐 Security Considerations

### LocalStorage Security

⚠️ **WARNING**: LocalStorage bukan tempat yang aman untuk data sensitif!

**Recommendations:**
1. **Jangan simpan password** di localStorage (sudah OK di kode ini)
2. **Jangan simpan token/JWT** di localStorage (use secure cookies)
3. **Enkripsi** data sensitif di localStorage
4. **Gunakan HTTPS** saja di production

### Contoh Enkripsi Sederhana
```typescript
// Encrypt data
btoa(JSON.stringify(data)) // Base64 encoding (bukan secure!)

// Decrypt data
JSON.parse(atob(encryptedData))
```

⚠️ **Note**: Base64 bukan enkripsi! Untuk produksi, gunakan:
- TweetNaCl.js
- crypto-js
- TweetNaCl.js

---

## 📱 Mobile-Specific Considerations

### Capacitor Storage (untuk Mobile App)

Untuk produksi dengan Capacitor (native mobile app):

```bash
npm install @capacitor/storage
```

```typescript
import { Storage } from '@capacitor/storage';

// Replace localStorage.setItem
await Storage.set({
  key: 'userProfile',
  value: JSON.stringify(profile)
});

// Replace localStorage.getItem
const { value } = await Storage.get({ key: 'userProfile' });
```

---

## 🚨 Error Codes & Messages

| Error | Cause | Solution |
|-------|-------|----------|
| "Email sudah terdaftar!" | Email duplicate | Gunakan email berbeda |
| "Email tidak ditemukan!" | Email tidak ada di system | Pastikan sudah register |
| "Password minimal 6 karakter!" | Password terlalu pendek | Gunakan password > 6 char |
| "Format email tidak valid!" | Email format salah | Gunakan format: user@domain.com |
| "Profil tidak ditemukan!" | Data tidak exists | Login ulang atau register |

---

## 📞 Support & Troubleshooting

### Common Issues & Solutions

**Q: Data hilang setelah refresh?**
A: Bersihkan cache, check localStorage

**Q: Email tidak terdeteksi saat login?**
A: Pastikan email lowercase, format benar

**Q: Foto tidak tersimpan?**
A: Check file size, format, browser storage limit

**Q: Form tidak ter-update?**
A: Check binding di template, use OnPush detection

---

## ✨ Next Steps

1. **Test di Real Device**: Gunakan Capacitor untuk test di Android/iOS
2. **Backend Integration**: Ganti localStorage dengan API backend
3. **Add Authentication**: Implementasi JWT token
4. **Add Photo Upload**: Implementasi upload ke server
5. **Add Encryption**: Encrypt data di localStorage
6. **Add Offline Support**: Cache data untuk offline mode

---

## 📚 Additional Resources

- [LocalStorage MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Capacitor Storage](https://capacitorjs.com/docs/apis/storage)
- [Angular Security](https://angular.io/guide/security)
- [Ionic Best Practices](https://ionicframework.com/docs)

---

**Last Updated**: January 2024
**Version**: 1.0
**Status**: Production Ready ✅
