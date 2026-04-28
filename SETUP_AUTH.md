# Panduan Setup Google Authentication & Email/Password

## 📋 Overview
Aplikasi Zakat Pintar sekarang memiliki tampilan login dan register yang menarik dengan dukungan:
- ✅ Login/Register dengan Email & Password
- ✅ Login/Register dengan Google
- ✅ Form validation
- ✅ Loading states
- ✅ User feedback (Toast messages)

## 🔧 Langkah Setup

### 1. **Setup untuk Google Authentication**

Anda memiliki 3 opsi untuk mengintegrasikan Google Auth:

#### **Opsi A: Firebase Authentication (Rekomendasi untuk Web)**
```bash
npm install firebase @angular/fire
```

**Setup Firebase:**
1. Buka https://console.firebase.google.com
2. Buat project baru
3. Enable "Google" sebagai sign-in method di Authentication
4. Copy config dan tautkan ke project

**Update `auth.service.ts`:**
```typescript
import { AngularFireAuth } from '@angular/fire/auth';
import { GoogleAuthProvider } from '@firebase/auth';

export class AuthService {
  constructor(private afAuth: AngularFireAuth) {}

  async googleSignIn(): Promise<AuthResponse> {
    try {
      const result = await this.afAuth.signInWithPopup(
        new GoogleAuthProvider()
      );
      const user: User = {
        email: result.user?.email || '',
        fullName: result.user?.displayName || '',
        photoUrl: result.user?.photoURL || '',
        accessToken: await result.user?.getIdToken() || ''
      };
      this.setCurrentUser(user);
      return { success: true, user };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }
}
```

#### **Opsi B: Capacitor Google Auth (untuk Mobile)**
```bash
npm install @capacitor-community/google-auth
```

**Setup:**
```typescript
import { GoogleAuth } from '@capacitor-community/google-auth';

export class AuthService {
  async googleSignIn(): Promise<AuthResponse> {
    try {
      const result = await GoogleAuth.signIn();
      const user: User = {
        email: result.email,
        fullName: result.name,
        photoUrl: result.image,
        accessToken: result.idToken
      };
      this.setCurrentUser(user);
      return { success: true, user };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }
}
```

#### **Opsi C: Backend API (Rekomendasi untuk Production)**
Gunakan endpoint backend Anda sendiri untuk handle Google OAuth flow.

---

### 2. **Setup untuk Email/Password Authentication**

Update method `login()` dan `register()` di `auth.service.ts`:

```typescript
// Untuk Backend API
login(email: string, password: string): Observable<AuthResponse> {
  return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, { 
    email, 
    password 
  }).pipe(
    tap(response => {
      if (response.user) {
        this.setCurrentUser(response.user);
      }
    })
  );
}

register(fullName: string, email: string, password: string): Observable<AuthResponse> {
  return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/register`, { 
    fullName, 
    email, 
    password 
  }).pipe(
    tap(response => {
      if (response.user) {
        this.setCurrentUser(response.user);
      }
    })
  );
}
```

---

### 3. **Inject AuthService ke Login & Register Pages**

Update `login.page.ts` dan `register.page.ts`:

```typescript
import { AuthService } from '../services/auth.service';

export class LoginPage {
  constructor(
    private authService: AuthService,
    private router: Router,
    private toastController: ToastController,
    private loadingController: LoadingController
  ) {}

  async onLogin() {
    const loading = await this.loadingController.create({
      message: 'Sedang masuk...',
    });
    await loading.present();

    try {
      const response = await this.authService.login(
        this.email, 
        this.password
      ).toPromise();
      
      if (response?.success) {
        this.presentToast('Login berhasil!', 'success');
        this.router.navigate(['/home']);
      }
    } catch (error) {
      this.presentToast('Login gagal!', 'danger');
    }
    loading.dismiss();
  }

  async loginWithGoogle() {
    const loading = await this.loadingController.create({
      message: 'Menghubungkan dengan Google...',
    });
    await loading.present();

    try {
      const response = await this.authService.googleSignIn();
      if (response.success) {
        this.presentToast('Login dengan Google berhasil!', 'success');
        this.router.navigate(['/home']);
      }
    } catch (error) {
      this.presentToast('Login dengan Google gagal!', 'danger');
    }
    loading.dismiss();
  }
}
```

---

### 4. **Tambah HttpClientModule ke app.module.ts**

Pastikan module sudah ada:
```typescript
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  imports: [
    // ... other imports
    HttpClientModule,
  ]
})
export class AppModule { }
```

---

## 🎨 Tampilan yang Sudah Diimplementasikan

### Login Page
- ✅ Logo dengan gradient background
- ✅ Form email & password
- ✅ Password visibility toggle
- ✅ Button login yang menarik
- ✅ Button "Masuk dengan Google"
- ✅ Link ke register page
- ✅ Modern design dengan shadow & gradient

### Register Page
- ✅ Logo dengan gradient background  
- ✅ Form full name, email, password, confirm password
- ✅ Password & confirm password visibility toggle
- ✅ Validasi form (check password match, minimum length)
- ✅ Button register yang menarik
- ✅ Button "Daftar dengan Google"
- ✅ Link ke login page
- ✅ Modern design dengan shadow & gradient

---

## 📝 File yang Diubah/Ditambah

```
src/app/auth/
├── login/
│   ├── login.page.html (✏️ Updated)
│   ├── login.page.ts (✏️ Updated)
│   └── login.page.scss (✏️ Updated)
├── register/
│   ├── register.page.html (✏️ Updated)
│   ├── register.page.ts (✏️ Updated)
│   └── register.page.scss (✏️ Updated)
└── services/
    └── auth.service.ts (✨ New)
```

---

## 🚀 Next Steps

1. **Pilih metode authentication** (Firebase, Capacitor Google Auth, atau Backend API)
2. **Install packages** sesuai pilihan Anda
3. **Update auth.service.ts** dengan implementasi yang sesuai
4. **Test login & register** di aplikasi
5. **Implement refresh token** untuk security yang lebih baik
6. **Tambah password reset** functionality (optional)
7. **Tambah email verification** (optional)

---

## 🔐 Security Tips

- 🔒 Jangan expose sensitive data di localStorage untuk production
- 🔒 Gunakan HttpOnly cookies untuk token storage
- 🔒 Implement refresh token mechanism
- 🔒 Add CSRF protection
- 🔒 Validate input di backend

---

## 📚 Resources

- [Firebase Authentication Docs](https://firebase.google.com/docs/auth)
- [Capacitor Google Auth](https://github.com/capacitor-community/google-auth)
- [Ionic Framework Docs](https://ionicframework.com/docs)
- [Angular Security](https://angular.io/guide/security)

---

**Happy coding! 🎉**
