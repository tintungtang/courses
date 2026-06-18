import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CardButtonV2Remote } from './card-button-v2-remote';
import { CartButtonRemote } from './cart-button-remote';

@Component({
  imports: [CardButtonV2Remote, CartButtonRemote, RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'host';
}
