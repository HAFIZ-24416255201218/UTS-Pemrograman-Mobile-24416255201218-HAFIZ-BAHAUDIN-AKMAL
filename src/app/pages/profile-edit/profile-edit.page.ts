import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ProfileService } from '../../auth/services/profile.service';
import { Profile } from '../../auth/models/profile.model';

@Component({
  selector: 'app-profile-edit',
  templateUrl: './profile-edit.page.html',
  styleUrls: ['./profile-edit.page.scss'],
  standalone: false,
})
export class ProfileEditPage implements OnInit {
  profileData: Profile | null = null;

  formData = {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    dateOfBirth: '',
    gender: '',
    occupation: '',
    maritalStatus: '',
    bio: '',
    photoUrl: '',
    password: '',
    confirmPassword: ''
  };

  showPassword = false;
  showConfirmPassword = false;
  photoPreview: string | ArrayBuffer | null = null;
  isSubmitting = false;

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
      this.formData.fullName = profile.fullName;
      this.formData.email = profile.email;
      this.formData.phone = profile.phone || '';
      this.formData.address = profile.address || '';
      this.formData.dateOfBirth = profile.dateOfBirth || '';
      this.formData.gender = profile.gender || '';
      this.formData.occupation = profile.occupation || '';
      this.formData.maritalStatus = profile.maritalStatus || '';
      this.formData.bio = profile.bio || '';
      this.formData.photoUrl = profile.photoUrl || '';
      if (this.formData.photoUrl) {
        this.photoPreview = this.formData.photoUrl;
      }
    } else {
      this.showToast('Data profil tidak ditemukan. Silakan login ulang.');
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 1500);
    }
  }

  onPhotoSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      // Validasi ukuran file (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        this.showToast('Ukuran foto maksimal 5MB!');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.photoPreview = e.target.result;
        this.formData.photoUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  isEmailInvalid(): boolean {
    if (!this.formData.email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return !emailRegex.test(this.formData.email);
  }

  async saveChanges() {
    // Validasi input
    if (!this.formData.fullName || !this.formData.fullName.trim()) {
      this.showToast('Nama lengkap tidak boleh kosong!');
      return;
    }

    if (!this.formData.email || !this.formData.email.trim()) {
      this.showToast('Email tidak boleh kosong!');
      return;
    }

    // Validasi email format
    if (this.isEmailInvalid()) {
      this.showToast('Format email tidak valid! (contoh: user@gmail.com)');
      return;
    }

    // Jika ada password baru, validasi password
    if (this.formData.password) {
      if (this.formData.password.length < 6) {
        this.showToast('Password minimal 6 karakter!');
        return;
      }

      if (this.formData.password !== this.formData.confirmPassword) {
        this.showToast('Password tidak cocok!');
        return;
      }
    }

    this.isSubmitting = true;

    try {
      if (!this.profileData || !this.profileData.id) {
        this.showToast('Profil tidak ditemukan!');
        return;
      }

      // Prepare update data
      const gender = (this.formData.gender || undefined) as 'male' | 'female' | 'other' | undefined;
      const maritalStatus = (this.formData.maritalStatus || undefined) as 'single' | 'married' | 'divorced' | 'widowed' | undefined;
      
      const updateData = {
        fullName: this.formData.fullName.trim(),
        email: this.formData.email.trim(),
        phone: this.formData.phone.trim() || undefined,
        address: this.formData.address.trim() || undefined,
        dateOfBirth: this.formData.dateOfBirth || undefined,
        gender: gender,
        occupation: this.formData.occupation.trim() || undefined,
        maritalStatus: maritalStatus,
        bio: this.formData.bio.trim() || undefined,
        photoUrl: this.formData.photoUrl || undefined
      };

      // Call ProfileService to update
      this.profileService.updateProfile(this.profileData.id, updateData).subscribe(
        response => {
          if (response.success) {
            this.showToast('Profil berhasil disimpan!');
            
            // Reset password fields
            this.formData.password = '';
            this.formData.confirmPassword = '';
            
            // Kembali ke halaman detail profil
            setTimeout(() => {
              this.router.navigate(['/profile-detail']);
            }, 1500);
          } else {
            this.showToast(response.message || 'Terjadi kesalahan saat menyimpan profil!');
          }
          this.isSubmitting = false;
        },
        error => {
          this.showToast('Terjadi kesalahan saat menyimpan data!');
          this.isSubmitting = false;
        }
      );
    } catch (error) {
      this.showToast('Terjadi kesalahan saat memproses data!');
      this.isSubmitting = false;
    }
  }

  cancelEdit() {
    this.router.navigate(['/profile-detail']);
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
