/**
 * CONTOH PENGGUNAAN PROFILE SERVICE
 * 
 * File ini berisi berbagai contoh implementasi ProfileService
 * untuk register, login, detail profile, dan edit profile.
 * 
 * Gunakan contoh-contoh ini sebagai referensi untuk implementasi Anda!
 */

import { Component, OnInit } from '@angular/core';
import { ProfileService } from './auth/services/profile.service';
import { Profile, RegisterProfileInput, UpdateProfileInput } from './auth/models/profile.model';

@Component({
  selector: 'app-profile-examples',
  template: `<h1>Profile Service Examples - Check Console</h1>`
})
export class ProfileExamplesComponent implements OnInit {

  constructor(private profileService: ProfileService) {}

  ngOnInit() {
    this.exampleUsage();
  }

  // ============================================
  // 1. EXAMPLE: REGISTER
  // ============================================
  exampleRegister() {
    console.log('=== EXAMPLE: REGISTER NEW USER ===');

    const registerData: RegisterProfileInput = {
      fullName: 'Ahmed Rahman',
      email: 'ahmed@example.com',
      password: 'secure123',
      phone: '08123456789'
    };

    this.profileService.registerProfile(registerData).subscribe(
      response => {
        if (response.success) {
          console.log('✅ Register berhasil!');
          console.log('Profil baru:', response.data);
          // Set sebagai current profile
          if (response.data) {
            this.profileService.setCurrentProfile(response.data);
          }
        } else {
          console.log('❌ Register gagal:', response.message);
        }
      },
      error => {
        console.error('Error saat register:', error);
      }
    );
  }

  // ============================================
  // 2. EXAMPLE: LOGIN
  // ============================================
  exampleLogin() {
    console.log('=== EXAMPLE: LOGIN ===');

    this.profileService.loginWithEmail('ahmed@example.com').subscribe(
      response => {
        if (response.success) {
          console.log('✅ Login berhasil!');
          console.log('Profil yang login:', response.data);
        } else {
          console.log('❌ Login gagal:', response.message);
        }
      },
      error => {
        console.error('Error saat login:', error);
      }
    );
  }

  // ============================================
  // 3. EXAMPLE: GET CURRENT PROFILE
  // ============================================
  exampleGetCurrentProfile() {
    console.log('=== EXAMPLE: GET CURRENT PROFILE ===');

    const currentProfile = this.profileService.getCurrentProfile();
    if (currentProfile) {
      console.log('✅ Profil saat ini ditemukan:');
      console.log('Nama:', currentProfile.fullName);
      console.log('Email:', currentProfile.email);
      console.log('Phone:', currentProfile.phone);
      console.log('Address:', currentProfile.address);
    } else {
      console.log('⚠️ Tidak ada profil yang aktif');
    }
  }

  // ============================================
  // 4. EXAMPLE: GET PROFILE BY EMAIL
  // ============================================
  exampleGetProfileByEmail() {
    console.log('=== EXAMPLE: GET PROFILE BY EMAIL ===');

    const profile = this.profileService.getProfileByEmail('ahmed@example.com');
    if (profile) {
      console.log('✅ Profil ditemukan:');
      console.log(profile);
    } else {
      console.log('❌ Profil tidak ditemukan');
    }
  }

  // ============================================
  // 5. EXAMPLE: GET ALL PROFILES
  // ============================================
  exampleGetAllProfiles() {
    console.log('=== EXAMPLE: GET ALL PROFILES ===');

    const allProfiles = this.profileService.getAllProfiles();
    console.log('Total pengguna terdaftar:', allProfiles.length);
    allProfiles.forEach((profile, index) => {
      console.log(`${index + 1}. ${profile.fullName} (${profile.email})`);
    });
  }

  // ============================================
  // 6. EXAMPLE: UPDATE PROFILE
  // ============================================
  exampleUpdateProfile() {
    console.log('=== EXAMPLE: UPDATE PROFILE ===');

    // Dapatkan profil yang ingin diupdate
    const profile = this.profileService.getProfileByEmail('ahmed@example.com');
    
    if (profile && profile.id) {
      const updateData: UpdateProfileInput = {
        phone: '08987654321',
        address: 'Jl. Merdeka No. 10, Jakarta',
        occupation: 'Software Engineer',
        dateOfBirth: '1995-03-15',
        gender: 'male',
        maritalStatus: 'married',
        bio: 'Full stack developer passionate about creating amazing apps'
      };

      this.profileService.updateProfile(profile.id, updateData).subscribe(
        response => {
          if (response.success) {
            console.log('✅ Update berhasil!');
            console.log('Profil diupdate:', response.data);
          } else {
            console.log('❌ Update gagal:', response.message);
          }
        },
        error => {
          console.error('Error saat update:', error);
        }
      );
    } else {
      console.log('⚠️ Profil tidak ditemukan');
    }
  }

  // ============================================
  // 7. EXAMPLE: UPDATE CURRENT PROFILE
  // ============================================
  exampleUpdateCurrentProfile() {
    console.log('=== EXAMPLE: UPDATE CURRENT PROFILE ===');

    const updateData: UpdateProfileInput = {
      phone: '08111111111',
      bio: 'Updated bio from current user'
    };

    this.profileService.updateCurrentProfile(updateData).subscribe(
      response => {
        if (response.success) {
          console.log('✅ Profil Anda diupdate!');
          console.log('Data baru:', response.data);
        } else {
          console.log('❌ Update gagal:', response.message);
        }
      },
      error => {
        console.error('Error saat update:', error);
      }
    );
  }

  // ============================================
  // 8. EXAMPLE: DELETE PROFILE
  // ============================================
  exampleDeleteProfile() {
    console.log('=== EXAMPLE: DELETE PROFILE ===');

    // Dapatkan profil yang ingin dihapus
    const profile = this.profileService.getProfileByEmail('ahmed@example.com');
    
    if (profile && profile.id) {
      this.profileService.deleteProfile(profile.id).subscribe(
        response => {
          if (response.success) {
            console.log('✅ Profil berhasil dihapus!');
            console.log(response.message);
          } else {
            console.log('❌ Hapus gagal:', response.message);
          }
        },
        error => {
          console.error('Error saat hapus:', error);
        }
      );
    }
  }

  // ============================================
  // 9. EXAMPLE: SUBSCRIBE TO CHANGES
  // ============================================
  exampleSubscribeToChanges() {
    console.log('=== EXAMPLE: SUBSCRIBE TO CHANGES ===');

    // Subscribe ke perubahan current profile
    this.profileService.currentProfile$.subscribe(profile => {
      if (profile) {
        console.log('📢 Current profile berubah:', profile.fullName);
      } else {
        console.log('📢 Tidak ada current profile');
      }
    });

    // Subscribe ke perubahan all profiles
    this.profileService.allProfiles$.subscribe(profiles => {
      console.log('📢 Total profil berubah:', profiles.length);
    });
  }

  // ============================================
  // 10. EXAMPLE: LOGOUT & CLEAR
  // ============================================
  exampleLogout() {
    console.log('=== EXAMPLE: LOGOUT ===');

    this.profileService.logout();
    console.log('✅ Logout berhasil, profil saat ini dihapus');

    const currentProfile = this.profileService.getCurrentProfile();
    console.log('Current profile setelah logout:', currentProfile); // Should be null
  }

  // ============================================
  // 11. EXAMPLE: CLEAR ALL DATA (dangerous!)
  // ============================================
  exampleClearAllData() {
    console.log('=== EXAMPLE: CLEAR ALL DATA ===');

    if (confirm('Yakin ingin menghapus semua data profile?')) {
      this.profileService.clearAllData();
      console.log('✅ Semua data profile dihapus');
    }
  }

  // ============================================
  // 12. EXAMPLE: CHECK LOCALSTORAGE
  // ============================================
  exampleCheckLocalStorage() {
    console.log('=== EXAMPLE: CHECK LOCALSTORAGE ===');

    const currentUser = localStorage.getItem('userProfile');
    const allProfiles = localStorage.getItem('allProfiles');

    console.log('Data di localStorage:');
    console.log('Current User:', currentUser ? JSON.parse(currentUser) : 'None');
    console.log('All Profiles:', allProfiles ? JSON.parse(allProfiles) : 'None');
  }

  // ============================================
  // 13. REAL WORLD EXAMPLE: PROFILE FLOW
  // ============================================
  exampleRealWorldFlow() {
    console.log('=== EXAMPLE: REAL WORLD FLOW ===');

    // Step 1: Register
    console.log('📍 Step 1: User Register');
    this.profileService.registerProfile({
      fullName: 'Siti Nurhaliza',
      email: 'siti@example.com',
      password: 'secure456',
      phone: '08567890123'
    }).subscribe(resp1 => {
      if (resp1.success && resp1.data) {
        console.log('✅ Registrasi berhasil');
        this.profileService.setCurrentProfile(resp1.data);

        // Step 2: Login
        console.log('📍 Step 2: User Login');
        this.profileService.loginWithEmail('siti@example.com').subscribe(resp2 => {
          if (resp2.success) {
            console.log('✅ Login berhasil');

            // Step 3: View Profile
            console.log('📍 Step 3: View Profile');
            const currentProfile = this.profileService.getCurrentProfile();
            console.log('Profile:', currentProfile?.fullName);

            // Step 4: Update Profile
            console.log('📍 Step 4: Edit Profile');
            if (currentProfile?.id) {
              this.profileService.updateProfile(currentProfile.id, {
                phone: '08567890999',
                address: 'Jl. Ahmad Yani 123, Bandung'
              }).subscribe(resp3 => {
                if (resp3.success) {
                  console.log('✅ Profile updated');
                  const updated = this.profileService.getCurrentProfile();
                  console.log('Updated data:', updated?.phone, updated?.address);
                }
              });
            }
          }
        });
      }
    });
  }

  // ============================================
  // 14. EXAMPLE: ERROR HANDLING
  // ============================================
  exampleErrorHandling() {
    console.log('=== EXAMPLE: ERROR HANDLING ===');

    // Coba daftar dengan email yang sudah ada
    this.profileService.registerProfile({
      fullName: 'Duplicate User',
      email: 'ahmed@example.com' // Email sudah ada
    }).subscribe(
      response => {
        if (response.success) {
          console.log('✅ Success');
        } else {
          console.warn('⚠️ Business Error:', response.message);
          // Tampilkan error message ke user
        }
      },
      error => {
        console.error('❌ Technical Error:', error);
        // Handle technical errors
      }
    );
  }

  // ============================================
  // MAIN EXAMPLE USAGE
  // ============================================
  exampleUsage() {
    console.log('╔════════════════════════════════════════╗');
    console.log('║  PROFILE SERVICE - EXAMPLE USAGE      ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('');
    console.log('Uncomment contoh di bawah untuk menjalankan:');
    console.log('');

    // Uncomment salah satu contoh di bawah untuk menjalankan:
    // this.exampleRegister();
    // this.exampleLogin();
    // this.exampleGetCurrentProfile();
    // this.exampleGetProfileByEmail();
    // this.exampleGetAllProfiles();
    // this.exampleUpdateProfile();
    // this.exampleUpdateCurrentProfile();
    // this.exampleDeleteProfile();
    // this.exampleSubscribeToChanges();
    // this.exampleLogout();
    // this.exampleClearAllData();
    // this.exampleCheckLocalStorage();
    // this.exampleRealWorldFlow();
    // this.exampleErrorHandling();
  }
}

/**
 * QUICK USAGE GUIDE
 * 
 * 1. INJECT SERVICE di component:
 *    constructor(private profileService: ProfileService) {}
 * 
 * 2. REGISTER:
 *    this.profileService.registerProfile({...}).subscribe(resp => {...});
 * 
 * 3. LOGIN:
 *    this.profileService.loginWithEmail(email).subscribe(resp => {...});
 * 
 * 4. GET CURRENT:
 *    const profile = this.profileService.getCurrentProfile();
 * 
 * 5. UPDATE:
 *    this.profileService.updateCurrentProfile({...}).subscribe(resp => {...});
 * 
 * 6. DELETE:
 *    this.profileService.deleteProfile(id).subscribe(resp => {...});
 * 
 * 7. LOGOUT:
 *    this.profileService.logout();
 */
