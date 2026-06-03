import { Component, AfterViewInit } from '@angular/core';
import { MyGame } from '../game/game';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements AfterViewInit {

  ngAfterViewInit() {

    setTimeout(() => {
      new MyGame('gameContainer');
    }, 5000);

  }

}