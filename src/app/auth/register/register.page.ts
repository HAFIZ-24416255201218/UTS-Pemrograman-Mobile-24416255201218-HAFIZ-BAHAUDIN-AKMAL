import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController, LoadingController } from '@ionic/angular';
import { ProfileService } from '../services/profile.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false,
})
export class RegisterPage implements OnInit {
  fullName: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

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

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  async onRegister() {
    if (!this.fullName || !this.email || !this.password || !this.confirmPassword) {
      this.presentToast('Semua field harus diisi!', 'warning');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.presentToast('Password tidak cocok!', 'warning');
      return;
    }

    if (this.password.length < 6) {
      this.presentToast('Password minimal 6 karakter!', 'warning');
      return;
    }

    // Validasi email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.presentToast('Format email tidak valid! (contoh: user@gmail.com)', 'warning');
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Sedang membuat akun...',
      translucent: true,
    });
    await loading.present();

    try {
      // Gunakan ProfileService untuk register
      this.profileService.registerProfile({
        fullName: this.fullName.trim(),
        email: this.email.trim().toLowerCase(),
        password: this.password
      }).subscribe(
        response => {
          loading.dismiss();
          
          if (response.success) {
            // Set profil sebagai current profile
            if (response.data) {
              this.profileService.setCurrentProfile(response.data);
            }
            
            this.presentToast('Akun berhasil dibuat! Silakan login.', 'success');
            
            // Reset form
            this.fullName = '';
            this.email = '';
            this.password = '';
            this.confirmPassword = '';
            
            // Navigasi ke login atau home
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 1500);
          } else {
            this.presentToast(response.message || 'Registrasi gagal. Silakan coba lagi.', 'danger');
          }
        },
        error => {
          loading.dismiss();
          this.presentToast('Terjadi kesalahan saat registrasi. Silakan coba lagi.', 'danger');
        }
      );
    } catch (error) {
      loading.dismiss();
      this.presentToast('Registrasi gagal. Silakan coba lagi.', 'danger');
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
