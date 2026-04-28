# Implementasi AuthGuard & AuthInterceptor

## 🔐 AuthGuard - Protect Routes

### Apa itu AuthGuard?
AuthGuard adalah Angular guard yang mencegah user yang belum login mengakses protected routes.

### Cara Menggunakan:

**1. Update `app-routing.module.ts`:**
```typescript
import { AuthGuard } from './auth/guards/auth.guard';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then(m => m.HomePageModule),
    canActivate: [AuthGuard]  // ← Protect route ini
  },
  {
    path: 'login',
    loadChildren: () => import('./auth/login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./auth/register/register.module').then(m => m.RegisterPageModule)
  },
  // ... protected routes lainnya
  {
    path: 'kalkulator',
    canActivate: [AuthGuard],
    loadChildren: () => import('./pages/kalkulator/kalkulator.module').then(m => m.KalkulatorPageModule)
  },
  // Redirect jika route tidak ditemukan
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
```

---

## 🔌 AuthInterceptor - Auto Add Token to Requests

### Apa itu AuthInterceptor?
AuthInterceptor secara otomatis menambahkan Bearer token dari user yang sudah login ke setiap HTTP request.

### Cara Menggunakan:

**1. Update `app.module.ts`:**
```typescript
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './auth/interceptors/auth.interceptor';

@NgModule({
  imports: [
    // ... other imports
    HttpClientModule,
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ]
})
export class AppModule { }
```

### Contoh Request yang akan di-intercept:
```typescript
// Request yang dikirim:
GET /api/profile

// Akan otomatis menjadi:
GET /api/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 📊 Flow Authentication

```
┌─────────────────┐
│  User Page      │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────┐
│  Login / Register Component         │
│  • email, password input            │
│  • Google Auth button               │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│  AuthService                        │
│  • login()                          │
│  • register()                       │
│  • googleSignIn()                   │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│  Backend / Firebase / Google Auth   │
│  Validate credentials & return      │
│  token, user data                   │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│  AuthService                        │
│  • Store token & user data          │
│  • Update currentUser$ Observable   │
│  • Save to localStorage             │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│  Login/Register Page                │
│  • Show success toast               │
│  • Navigate to home                 │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│  AuthGuard                          │
│  • Check if user is logged in       │
│  • canActivate() return true/false  │
└────────┬────────────────────────────┘
         │
      ├─ YES ─→ ┌──────────────────┐
         │      │  Allow to page   │
         │      └──────────────────┘
         │
         │
      NO ──→ ┌──────────────────────┐
            │ Redirect to /login   │
            └──────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│  Protected Page (Home)              │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│  HTTP Request (GET /api/profile)    │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│  AuthInterceptor                    │
│  • Get token dari AuthService       │
│  • Add Authorization header         │
│  • Send request dengan token        │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│  Backend                            │
│  • Validate token                   │
│  • Return data jika valid           │
│  • Return 401 jika token invalid    │
└─────────────────────────────────────┘
```

---

## 🔄 Error Handling (Advanced)

Jika backend mengembalikan 401 (Unauthorized), Anda bisa update interceptor untuk handle token refresh:

```typescript
import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const user = this.authService.currentUserValue;
    
    if (user && user.accessToken) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${user.accessToken}`
        }
      });
    }

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // Token expired atau invalid
          this.authService.logout();
          this.router.navigate(['/login']);
        }
        return throwError(error);
      })
    );
  }
}
```

---

## 📝 Checklist Implementation

- [ ] Buat auth.guard.ts (sudah dibuat ✅)
- [ ] Buat auth.interceptor.ts (sudah dibuat ✅)
- [ ] Update app.module.ts dengan AuthInterceptor
- [ ] Update app-routing.module.ts dengan AuthGuard
- [ ] Test login & protected routes
- [ ] Test token di Network tab (browser DevTools)
- [ ] Test logout

---

**Selesai! Aplikasi Anda sekarang memiliki authentication yang aman! 🎉**
