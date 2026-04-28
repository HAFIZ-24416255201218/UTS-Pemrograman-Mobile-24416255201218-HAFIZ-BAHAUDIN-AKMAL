import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';
import { GoogleUserService } from '../../services/google-user.service';
import { GoogleSignInResult } from '../../models/google-user.model';

@Component({
  selector: 'app-google-signin',
  templateUrl: './google-signin.component.html',
  styleUrls: ['./google-signin.component.scss'],
})
export class GoogleSigninComponent implements OnInit {
  loading: any;

  constructor(
    private googleUserService: GoogleUserService,
    private router: Router,
    private alertController: AlertController,
    private loadingController: LoadingController
  ) {}

  ngOnInit() {
    // Inisialisasi Google Sign-In jika diperlukan
    this.initializeGoogleSignIn();
  }

  /**
   * Inisialisasi Google Sign-In
   * Pilihan implementasi:
   * 1. Google Sign-In Button (Web)
   * 2. Capacitor Google Auth (Native)
   * 3. Firebase
   */
  initializeGoogleSignIn() {
    // TODO: Implementasikan sesuai pilihan
    // Lihat: https://developers.google.com/identity/sign-in/web/sign-in
  }

  /**
   * Handle Google Sign-In Button Click
   * Untuk Web/PWA:
   */
  async onGoogleSignIn(googleUser: any) {
    await this.handleGoogleSignIn(googleUser);
  }

  /**
   * Handle Google Sign-In untuk Capacitor (Native Android/iOS)
   */
  async onNativeGoogleSignIn() {
    // TODO: Uncomment jika menggunakan Capacitor Google Auth
    /*
    try {
      await this.showLoading('Sedang login dengan Google...');
      
      import { GoogleAuth } from '@capacitor-community/google-auth';
      
      const result = await GoogleAuth.signIn();
      
      const googleSignInResult: GoogleSignInResult = {
        id: result.id,
        email: result.email,
        name: result.name,
        givenName: result.givenName,
        familyName: result.familyName,
        photoUrl: result.imageUrl,
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        idToken: result.idToken
      };
      
      await this.handleGoogleSignIn(googleSignInResult);
    } catch (error: any) {
      await this.hideLoading();
      await this.showError('Login Gagal', error.message || 'Tidak dapat login dengan Google');
    }
    */
  }

  /**
   * Handle hasil Google Sign-In
   */
  private async handleGoogleSignIn(googleSignInResult: GoogleSignInResult) {
    try {
      await this.showLoading('Memproses data Google...');

      // Register atau login ke backend
      this.googleUserService.registerOrLoginWithGoogle(googleSignInResult).subscribe(
        async (response) => {
          await this.hideLoading();

          if (response.success) {
            await this.showSuccess('Login Berhasil', 'Anda berhasil login dengan Google');
            
            // Redirect ke home atau page yang diminta
            this.router.navigate(['/home']);
          } else {
            await this.showError('Login Gagal', response.message || 'Tidak dapat login');
          }
        },
        async (error) => {
          await this.hideLoading();
          
          if (error.error === 409) {
            await this.showError('Email Sudah Terdaftar', 'Email ini sudah digunakan dengan akun lain');
          } else {
            await this.showError('Login Gagal', error.message || 'Kesalahan server');
          }
        }
      );
    } catch (error: any) {
      await this.hideLoading();
      await this.showError('Error', error.message || 'Terjadi kesalahan');
    }
  }

  /**
   * Show loading indicator
   */
  private async showLoading(message: string = 'Loading...') {
    this.loading = await this.loadingController.create({
      message: message,
      spinner: 'circles'
    });
    await this.loading.present();
  }

  /**
   * Hide loading indicator
   */
  private async hideLoading() {
    if (this.loading) {
      await this.loading.dismiss();
    }
  }

  /**
   * Show success alert
   */
  private async showSuccess(header: string, message: string) {
    const alert = await this.alertController.create({
      header: header,
      message: message,
      buttons: ['OK']
    });
    await alert.present();
  }

  /**
   * Show error alert
   */
  private async showError(header: string, message: string) {
    const alert = await this.alertController.create({
      header: header,
      message: message,
      buttons: ['OK']
    });
    await alert.present();
  }
}
