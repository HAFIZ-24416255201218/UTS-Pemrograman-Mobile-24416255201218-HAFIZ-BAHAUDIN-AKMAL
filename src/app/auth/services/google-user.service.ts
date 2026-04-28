import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { GoogleUser, GoogleUserResponse, GoogleSignInResult } from '../models/google-user.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GoogleUserService {
  private apiUrl = `${environment.apiUrl}/api/auth/google`;
  private googleUserSubject: BehaviorSubject<GoogleUser | null>;
  public googleUser$: Observable<GoogleUser | null>;

  constructor(private http: HttpClient) {
    this.googleUserSubject = new BehaviorSubject<GoogleUser | null>(
      this.getStoredGoogleUser()
    );
    this.googleUser$ = this.googleUserSubject.asObservable();
  }

  /**
   * Dapatkan user Google yang tersimpan di localStorage
   */
  private getStoredGoogleUser(): GoogleUser | null {
    const stored = localStorage.getItem('googleUser');
    return stored ? JSON.parse(stored) : null;
  }

  /**
   * Simpan user Google ke localStorage
   */
  private storeGoogleUser(user: GoogleUser): void {
    localStorage.setItem('googleUser', JSON.stringify(user));
    this.googleUserSubject.next(user);
  }

  /**
   * Registrasi/Login dengan Google
   * @param googleSignInResult Result dari Google Sign-In
   */
  registerOrLoginWithGoogle(googleSignInResult: GoogleSignInResult): Observable<GoogleUserResponse> {
    const payload = {
      googleId: googleSignInResult.id,
      email: googleSignInResult.email,
      fullName: googleSignInResult.name,
      photoUrl: googleSignInResult.photoUrl || null,
      gender: null, // Akan diminta di halaman berikutnya jika diperlukan
      accessToken: googleSignInResult.accessToken,
      refreshToken: googleSignInResult.refreshToken || null
    };

    return this.http.post<GoogleUserResponse>(
      `${this.apiUrl}/register-or-login`,
      payload
    ).pipe(
      tap(response => {
        if (response.success && response.data) {
          this.storeGoogleUser(response.data);
        }
      }),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Update data Google user
   */
  updateGoogleUser(userId: string, data: Partial<GoogleUser>): Observable<GoogleUserResponse> {
    return this.http.put<GoogleUserResponse>(
      `${this.apiUrl}/${userId}`,
      data
    ).pipe(
      tap(response => {
        if (response.success && response.data) {
          this.storeGoogleUser(response.data);
        }
      }),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Get profile Google user
   */
  getGoogleUserProfile(userId: string): Observable<GoogleUserResponse> {
    return this.http.get<GoogleUserResponse>(
      `${this.apiUrl}/${userId}`
    ).pipe(
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Logout Google user
   */
  logoutGoogleUser(): Observable<{ success: boolean }> {
    const userId = this.googleUserSubject.value?.id;
    
    return this.http.post<{ success: boolean }>(
      `${this.apiUrl}/${userId}/logout`,
      {}
    ).pipe(
      tap(() => {
        localStorage.removeItem('googleUser');
        this.googleUserSubject.next(null);
      }),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Update gender (data tambahan)
   */
  updateGender(userId: string, gender: string): Observable<GoogleUserResponse> {
    return this.updateGoogleUser(userId, { gender });
  }

  /**
   * Get current user
   */
  get currentGoogleUser(): GoogleUser | null {
    return this.googleUserSubject.value;
  }

  /**
   * Check apakah user sudah login dengan Google
   */
  get isGoogleUserLoggedIn(): boolean {
    return this.currentGoogleUser !== null;
  }

  /**
   * Handle HTTP errors
   */
  private handleError(error: any) {
    console.error('GoogleUserService Error:', error);
    
    let errorMessage = 'Terjadi kesalahan';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else if (error.status) {
      switch (error.status) {
        case 400:
          errorMessage = error.error?.message || 'Request tidak valid';
          break;
        case 401:
          errorMessage = 'Tidak terautentikasi';
          break;
        case 403:
          errorMessage = 'Akses ditolak';
          break;
        case 404:
          errorMessage = 'User tidak ditemukan';
          break;
        case 409:
          errorMessage = 'Email sudah terdaftar';
          break;
        case 500:
          errorMessage = 'Server error';
          break;
      }
    }
    
    return throwError(() => ({
      success: false,
      message: errorMessage,
      error: error
    }));
  }
}
