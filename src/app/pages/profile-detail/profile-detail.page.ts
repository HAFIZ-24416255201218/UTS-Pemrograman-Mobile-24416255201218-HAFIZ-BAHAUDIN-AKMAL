import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ProfileService } from '../../auth/services/profile.service';
import { Profile } from '../../auth/models/profile.model';

@Component({
  selector: 'app-profile-detail',
  templateUrl: './profile-detail.page.html',
  styleUrls: ['./profile-detail.page.scss'],
  standalone: false,
})
export class ProfileDetailPage implements OnInit {
  profileData: Profile | null = null;

  constructor(
    private router: Router,
    private toastController: ToastController,
    private profileService: ProfileService
  ) {}

  ngOnInit() {
    this.loadUserData();
  }

  loadUserData() {
    const profile = this.profileService.getCurrentProfile();
    if (profile) {
      this.profileData = profile;
    } else {
      this.showToast('Data profil tidak ditemukan. Silakan login ulang.');
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 1500);
    }
  }

  goBack() {
    this.router.navigate(['/settings']);
  }

  goToEditProfile() {
    this.router.navigate(['/profile-edit']);
  }

  async copyToClipboard(text: string, label: string) {
    if (text) {
      try {
        await navigator.clipboard.writeText(text);
        this.showToast(`${label} disalin ke clipboard!`);
      } catch (err) {
        this.showToast(`Gagal menyalin ${label}!`);
      }
    }
  }

  private async showToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      position: 'bottom'
    });
    await toast.present();
  }
}
