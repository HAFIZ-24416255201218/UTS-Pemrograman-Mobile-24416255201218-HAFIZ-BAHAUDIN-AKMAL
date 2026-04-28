import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController, LoadingController } from '@ionic/angular';
import { ProfileService } from '../services/profile.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {
  email: string = '';
  password: string = '';
  showPassword: boolean = false;

  constructor(
    private router: Router,
    private toastController: ToastController,
    private loadingController: LoadingController,
    private profileService: ProfileService
  ) {}

  ngOnInit() {
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  async onLogin() {
    if (!this.email || !this.password) {
      this.presentToast('Email dan password harus diisi!', 'warning');
      return;
    }

    // Validasi email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.presentToast('Format email tidak valid!', 'warning');
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Sedang masuk...',
      translucent: true,
    });
    await loading.present();

    try {
      // Gunakan ProfileService untuk login
      this.profileService.loginWithEmail(this.email.trim().toLowerCase()).subscribe(
        response => {
          loading.dismiss();

          if (response.success && response.data) {
            this.presentToast('Login berhasil!', 'success');
            
            // Email sudah diverifikasi dan profil dimuat melalui ProfileService
            // Data sudah tersimpan di localStorage melalui setCurrentProfile
            localStorage.setItem('isLoggedIn', 'true');
            
            // Reset form
            this.email = '';
            this.password = '';
            
            // Navigasi ke home
            setTimeout(() => {
              this.router.navigate(['/home']);
            }, 1500);
          } else {
            this.presentToast(response.message || 'Email tidak ditemukan. Silakan daftar terlebih dahulu.', 'warning');
          }
        },
        error => {
          loading.dismiss();
          this.presentToast('Login gagal. Silakan coba lagi.', 'danger');
        }
      );
    } catch (error) {
      loading.dismiss();
      this.presentToast('Login gagal. Silakan coba lagi.', 'danger');
    }
  }

  async presentToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom',
      color,
    });
    await toast.present();
  }
}
