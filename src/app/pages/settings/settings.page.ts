import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: false,
})
export class SettingsPage implements OnInit {

  menuItems = [
    {
      title: 'Tentang Aplikasi',
      icon: 'information-circle-outline',
      action: 'about',
      titleKey: 'settings.about'
    },
    {
      title: 'Kebijakan Privasi',
      icon: 'document-text-outline',
      action: 'privacy',
      titleKey: 'settings.privacy'
    },
    {
      title: 'Pusat Bantuan',
      icon: 'help-circle-outline',
      action: 'help',
      titleKey: 'settings.help'
    }
  ];

  constructor(
    private router: Router,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    // No initialization needed without profile
  }

  ionViewWillEnter() {
    // Page enter hook (can be used for future enhancements)
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  handleMenuAction(action: string) {
    switch(action) {
      case 'about':
        this.router.navigate(['/about-app']);
        break;
      case 'privacy':
        this.router.navigate(['/privacy-policy']);
        break;
      case 'help':
        this.router.navigate(['/help-center']);
        break;
    }
  }

  private async showToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      position: 'bottom',
      color: 'success'
    });
    await toast.present();
  }
}
