import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';

import { ScreenOrientation } from '@capacitor/screen-orientation';
import { StatusBar } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {

  constructor() {
    this.initializeApp();
  }

  async initializeApp() {

    // 🔒 trava paisagem
    try {
      await ScreenOrientation.lock({ orientation: 'landscape' });
    } catch (e) {
      console.log('Orientation lock failed', e);
    }

    // 🔥 fullscreen
    try {
      await StatusBar.hide();
    } catch (e) {
      console.log('StatusBar hide failed', e);
    }

    // 🎬 splash screen
    try {
      await SplashScreen.show({
        showDuration: 4000,
        autoHide: true
      });
    } catch (e) {
      console.log('SplashScreen error', e);
    }

  }
}