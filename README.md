# ZakatPintar

## Menjalankan Android di Windows

Jangan gunakan perintah Linux seperti:

```bash
export CAPACITOR_ANDROID_STUDIO_PATH=/opt/android-studio/bin/studio.sh
```

Karena project ini dijalankan di Windows, gunakan perintah berikut:

```powershell
npm run cap:sync
npm run android:open:win
```

Jika Android Studio sudah terdeteksi otomatis oleh Capacitor, perintah ini juga bisa dipakai:

```powershell
npm run android:open
```

Path Android Studio Windows yang dipakai script:

```text
C:\Program Files\Android\Android Studio\bin\studio64.exe
```

Kalau Android Studio terpasang di lokasi lain, ubah nilai `CAPACITOR_ANDROID_STUDIO_PATH` pada `package.json`.
