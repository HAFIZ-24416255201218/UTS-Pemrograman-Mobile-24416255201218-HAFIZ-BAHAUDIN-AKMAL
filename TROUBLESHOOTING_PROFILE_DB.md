# 🛠️ Troubleshooting & FAQ - Profile Database System

## ❓ Frequently Asked Questions

### Q1: Apakah data benar-benar tersimpan dan tidak hilang?
**A:** Ya! Data disimpan di **localStorage** browser yang bersifat persistent. Data akan tetap ada meskipun:
- ✅ Browser ditutup dan dibuka lagi
- ✅ Tab ditutup dan dibuka lagi
- ✅ Aplikasi di-refresh

Data akan **HILANG** jika:
- ❌ User clear browser cache/history
- ❌ Browser setting dihapus lewat DevTools
- ❌ Pindah dari Incognito/Private mode
- ❌ Beda domain/aplikasi

---

### Q2: Bagaimana cara lihat data yang tersimpan?
**A:** Buka DevTools:
1. Tekan `F12` atau `Ctrl+Shift+I`
2. Go to **Application** tab
3. Click **LocalStorage**
4. Select your domain
5. Cari keys: `userProfile`, `allProfiles`

```json
{
  "userProfile": { ... },
  "allProfiles": [ ... ]
}
```

---

### Q3: Berapa banyak data yang bisa disimpan?
**A:** LocalStorage limit per browser:
- Chrome: 5-10MB
- Firefox: 5-10MB
- Safari: 5-10MB
- Edge: 5-10MB

Untuk estimate:
- 1 profile dengan foto: ~50-100KB
- Jadi bisa simpan ribuan profile

---

### Q4: Bagaimana cara backup data profil?
**A:** 
```javascript
// Di browser console
const backup = localStorage.getItem('allProfiles');
console.log(backup);
// Copy dan save ke file .json
```

Atau gunakan function:
```typescript
downloadBackup() {
  const profiles = this.profileService.getAllProfiles();
  const dataStr = JSON.stringify(profiles, null, 2);
  const dataBlob = new Blob([dataStr], {type: 'application/json'});
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'profile_backup.json';
  link.click();
}
```

---

### Q5: Bagaimana cara restore data dari backup?
**A:**
```typescript
restoreBackup(jsonFile: File) {
  const reader = new FileReader();
  reader.onload = (e: any) => {
    const profiles = JSON.parse(e.target.result);
    localStorage.setItem('allProfiles', JSON.stringify(profiles));
    this.profileService.allProfilesSubject.next(profiles);
  };
  reader.readAsText(jsonFile);
}
```

---

### Q6: Bagaimana cara export semua data?
**A:**
```typescript
exportAsCSV() {
  const profiles = this.profileService.getAllProfiles();
  let csv = 'ID,Name,Email,Phone,Address\n';
  
  profiles.forEach(p => {
    csv += `${p.id},"${p.fullName}","${p.email}","${p.phone}","${p.address}"\n`;
  });
  
  const blob = new Blob([csv], {type: 'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'profiles.csv';
  a.click();
}
```

---

## 🚨 Common Problems & Solutions

### Problem 1: Data Tidak Tersimpan Saat Register

**Symptoms:**
- Register berhasil, tapi data tidak ada saat login

**Diagnosis:**
```javascript
// Check di console
localStorage.getItem('allProfiles')  // Hasilnya null atau kosong?
```

**Solutions:**

1. **Check if LocalStorage enabled:**
```javascript
try {
  localStorage.setItem('test', '1');
  localStorage.removeItem('test');
  console.log('✅ LocalStorage enabled');
} catch(e) {
  console.log('❌ LocalStorage disabled:', e);
}
```

2. **Check browser mode:**
- Jangan gunakan Incognito/Private mode
- Data tidak tersimpan di Incognito mode

3. **Clear cache dan try again:**
```javascript
localStorage.clear();
location.reload();
```

4. **Check console untuk error:**
- F12 → Console
- Cari error message
- Screenshot dan share error

---

### Problem 2: Login Tidak Bekerja (Email Not Found)

**Symptoms:**
- Sudah register, tapi saat login muncul "Email tidak ditemukan"

**Diagnosis:**
```typescript
// Di browser console
const allProfiles = JSON.parse(localStorage.getItem('allProfiles') || '[]');
console.table(allProfiles);
// Lihat apakah email ada di list
```

**Solutions:**

1. **Email case sensitivity:**
```typescript
// Email disimpan lowercase, cek:
const email = 'Test@Gmail.com'.toLowerCase();  // test@gmail.com
const found = allProfiles.find(p => p.email === email);
```

2. **Email format:**
- Format harus: `user@domain.com`
- Tidak boleh spasi: `user @ domain.com`
- Tidak boleh characters khusus

3. **Try register ulang dengan email baru:**
```typescript
// Di login page console
this.profileService.registerProfile({
  fullName: 'Test',
  email: 'newtest@example.com'
}).subscribe(resp => console.log(resp));
```

4. **Clear all dan start fresh:**
```javascript
localStorage.clear();
location.reload();
```

---

### Problem 3: Update Profil Tidak Muncul

**Symptoms:**
- Edit profil, klik simpan, tapi data di halaman detail tidak berubah

**Diagnosis:**
```typescript
// Check di profile-detail component
ngOnInit() {
  console.log('Profile saat load:', this.profileService.getCurrentProfile());
}
```

**Solutions:**

1. **Refresh halaman:**
```typescript
location.reload();
```

2. **Subscribe ke observable:**
```typescript
this.profileService.currentProfile$.subscribe(profile => {
  this.profileData = profile;
  // akan auto update saat ada perubahan
});
```

3. **Manual detection:**
```typescript
import { ChangeDetectorRef } from '@angular/core';

constructor(private cdr: ChangeDetectorRef) {}

ngOnInit() {
  this.profileService.updateCurrentProfile({...}).subscribe(response => {
    this.cdr.detectChanges();
  });
}
```

4. **Check Update response:**
```typescript
updateCurrentProfile(data: any) {
  this.profileService.updateCurrentProfile(data).subscribe(response => {
    console.log('Update response:', response);
    if (response.success) {
      console.log('Updated data:', response.data);
      // Manually update view
      this.profileData = response.data;
    }
  });
}
```

---

### Problem 4: Foto Tidak Tersimpan

**Symptoms:**
- Upload foto, tapi foto tidak muncul saat refresh

**Diagnosis:**
```typescript
// Check file size
const file = event.target.files[0];
console.log('File size:', file.size / 1024, 'KB');
console.log('Max size:', 5 * 1024, 'KB');
```

**Solutions:**

1. **Check file size (max 5MB):**
```typescript
if (file.size > 5 * 1024 * 1024) {
  console.log('Foto terlalu besar! Max 5MB');
  return;
}
```

2. **Check file format:**
```typescript
const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
if (!validTypes.includes(file.type)) {
  console.log('Format tidak didukung. Format: JPG, PNG, GIF, WEBP');
  return;
}
```

3. **Check localStorage limit:**
```javascript
// Check current usage
let totalSize = 0;
for (let key in localStorage) {
  totalSize += localStorage[key].length;
}
console.log('Current usage:', (totalSize / 1024 / 1024).toFixed(2), 'MB');
```

4. **Optimize foto:**
```typescript
// Compress image before saving
compressImage(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 400; // Resize to 400px
        canvas.height = 400;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, 400, 400);
        resolve(canvas.toDataURL('image/jpeg', 0.7)); // 70% quality
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}
```

---

### Problem 5: Multiple Users Konflik

**Symptoms:**
- Login user1, edit profil
- Logout dan login user2
- Data user1 masih ada atau tercampur dengan user2

**Diagnosis:**
```typescript
// Check current profile
const current = this.profileService.getCurrentProfile();
console.log('Current user:', current?.email);

// Check all profiles
const all = this.profileService.getAllProfiles();
console.log('All users:', all.map(p => p.email));
```

**Solutions:**

1. **Always logout before switch user:**
```typescript
logout() {
  this.profileService.logout();
  this.router.navigate(['/login']);
}

loginOtherUser() {
  this.profileService.logout();
  // clear form
  this.email = '';
  this.password = '';
}
```

2. **Check current profile saat login:**
```typescript
ngOnInit() {
  const current = this.profileService.getCurrentProfile();
  if (current) {
    // Sudah ada user, redirect ke home
    this.router.navigate(['/home']);
  }
}
```

3. **Manual switch user:**
```typescript
switchUser(email: string) {
  this.profileService.logout();
  this.profileService.loginWithEmail(email).subscribe(response => {
    if (response.success) {
      this.router.navigate(['/profile-detail']);
    }
  });
}
```

---

### Problem 6: Error Message "Service Undefined"

**Symptoms:**
```
ERROR: Cannot read property 'registerProfile' of undefined
```

**Diagnosis:**
- ProfileService tidak di-inject dengan baik

**Solutions:**

1. **Check import di component:**
```typescript
import { ProfileService } from '../../auth/services/profile.service';

@Component({...})
export class MyComponent {
  constructor(private profileService: ProfileService) {} // ✅ Correct
}
```

2. **Check provider di module:**
```typescript
import { ProfileService } from '../../auth/services/profile.service';

@NgModule({
  providers: [ProfileService]  // ✅ Add this
})
export class MyModule {}
```

3. **Check providedIn (di service):**
```typescript
@Injectable({
  providedIn: 'root'  // ✅ Already set in profile.service.ts
})
export class ProfileService {}
```

4. **Try using providedIn:**
- ProfileService sudah punya `providedIn: 'root'`
- Tidak perlu deklarasi di module
- Tapi kalau masih error, tambahkan di module

---

### Problem 7: Form Validation Errors

**Error: "Password minimal 6 karakter"**
```typescript
if (this.password.length < 6) {
  showError('Password minimal 6 karakter!');
  return;
}
```

**Error: "Password tidak cocok"**
```typescript
if (this.password !== this.confirmPassword) {
  showError('Password tidak cocok!');
  return;
}
```

**Error: "Email sudah terdaftar"**
```typescript
const existing = this.profileService.getProfileByEmail(email);
if (existing) {
  showError('Email sudah terdaftar!');
  return;
}
```

**Solutions:**
1. Pastikan semua field terisi
2. Gunakan correct format (email, password length)
3. Gunakan email baru untuk register
4. Check form validation di component

---

## ✅ Verification Checklist

Sebelum rilis/production, pastikan:

- [ ] Register berfungsi dengan benar
- [ ] Login dengan email existing berfungsi
- [ ] View profile detail menampilkan data correct
- [ ] Edit profile update data dengan benar
- [ ] Data ter-persist saat browser close/open
- [ ] Multiple users tidak konflik
- [ ] Email validation berfungsi
- [ ] Password validation berfungsi
- [ ] Foto upload + simpan berfungsi
- [ ] Delete profile berfungsi
- [ ] Logout berfungsi dengan benar
- [ ] LocalStorage tidak membengkak > 5MB
- [ ] Error messages user-friendly
- [ ] Loading states visible
- [ ] No console errors

---

## 🧪 Testing Checklist

### Functional Testing
```
□ Register dengan email baru
□ Login dengan email yang terdaftar
□ View profile detail yang sudah login
□ Edit salah satu field, simpan
□ Refresh halaman, data masih ada
□ Logout dan login dengan email lain
□ Data user yang berbeda sesuai
□ Delete profile dari list
```

### Edge Cases
```
□ Register dengan email duplicate
□ Login dengan email yang tidak exist
□ Password kurang dari 6 karakter
□ Password dan confirm tidak sama
□ Email format invalid
□ Field kosong saat submit
□ Foto size > 5MB
□ Foto format invalid
```

### Browser Compatibility
```
□ Chrome (latest)
□ Firefox (latest)
□ Safari (latest)
□ Edge (latest)
□ Mobile Chrome
□ Mobile Safari
```

---

## 🔧 Advanced Debugging

### Enable Service Logging
```typescript
// Di profile.service.ts, tambahkan:
private debug = true;

private log(message: string, data?: any) {
  if (this.debug) {
    console.log(`[ProfileService] ${message}`, data || '');
  }
}

// Gunakan di method:
registerProfile(input: RegisterProfileInput) {
  this.log('Registering user:', input);
  // ... rest of code
}
```

### Monitor LocalStorage Changes
```javascript
// Inject ke window untuk monitor
window.addEventListener('storage', (event) => {
  console.log('Storage changed:');
  console.log('Key:', event.key);
  console.log('Old value:', event.oldValue);
  console.log('New value:', event.newValue);
});
```

### Performance Monitoring
```typescript
// Measure method execution time
measurePerformance(methodName: string, callback: Function) {
  const start = performance.now();
  const result = callback();
  const end = performance.now();
  console.log(`${methodName} took ${(end - start).toFixed(2)}ms`);
  return result;
}
```

---

## 📞 How to Get Help

1. **Check console errors**: F12 → Console
2. **Verify localStorage**: F12 → Application → LocalStorage
3. **Check component binding**: Inspect element via DevTools
4. **Debug service**: Add console.log statements
5. **Check network**: F12 → Network tab

---

## 📝 Reporting Issues

Jika menemukan bug, dokumentasikan:
1. **Screenshot** error message
2. **Browser** dan **version**
3. **Steps to reproduce**
4. **Expected vs actual** result
5. **Console errors** (if any)
6. **LocalStorage** data (if relevant)

---

**Last Updated**: January 2024
**Version**: 1.0
**Status**: Troubleshooting Complete ✅
