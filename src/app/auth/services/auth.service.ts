import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

export interface User {
  id?: string;
  fullName?: string;
  email: string;
  photoUrl?: string;
  accessToken?: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser$: Observable<User | null>;

  constructor(private http: HttpClient) {
    this.currentUserSubject = new BehaviorSubject<User | null>(
      JSON.parse(localStorage.getItem('currentUser') || 'null')
    );
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  // Login dengan Email & Password
  login(email: string, password: string): Observable<AuthResponse> {
    // TODO: Ganti dengan endpoint backend Anda
    // return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, { email, password });
    
    // Untuk sekarang, simulasi
    return new Observable(observer => {
      observer.next({
        success: true,
        user: { email, accessToken: 'dummy-token' }
      });
      observer.complete();
    });
  }

  // Register dengan Email & Password
  register(fullName: string, email: string, password: string): Observable<AuthResponse> {
    // TODO: Ganti dengan endpoint backend Anda
    // return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/register`, { 
    //   fullName, email, password 
    // });
    
    // Untuk sekarang, simulasi
    return new Observable(observer => {
      observer.next({
        success: true,
        message: 'Registrasi berhasil!'
      });
      observer.complete();
    });
  }

  // Login dengan Google
  // Sebelum menggunakan method ini, install salah satu dari:
  // 1. npm install @capacitor-community/google-auth (untuk Capacitor)
  // 2. npm install firebase @angular/fire (untuk Firebase)
  // 3. npm install ng-gapi (untuk Google Sign-In)
  
  async googleSignIn(): Promise<AuthResponse> {
    try {
      // TODO: Implementasikan Google Sign-In
      // Pilihan 1: Menggunakan Capacitor Google Auth
      // import { GoogleAuth } from '@capacitor-community/google-auth';
      // const result = await GoogleAuth.signIn();
      
      // Pilihan 2: Menggunakan Firebase
      // const provider = new google.auth.GoogleAuthProvider();
      // const result = await this.afAuth.signInWithPopup(provider);
      
      // Untuk sekarang, simulasi
      const mockUser: User = {
        email: 'user@gmail.com',
        fullName: 'User Name',
        photoUrl: 'https://placehold.it/200',
        accessToken: 'google-token'
      };
      
      this.setCurrentUser(mockUser);
      
      return {
        success: true,
        user: mockUser
      };
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      return {
        success: false,
        message: 'Google Sign-In gagal'
      };
    }
  }

  // Register dengan Google
  async googleSignUp(): Promise<AuthResponse> {
    return this.googleSignIn(); // Sama dengan googleSignIn untuk sign up
  }

  // Logout
  logout(): void {
    // TODO: Implementasikan logout untuk Google Auth jika diperlukan
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  // Set current user
  private setCurrentUser(user: User): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  // Check jika user sudah login
  isLoggedIn(): boolean {
    return this.currentUserValue !== null;
  }
}
