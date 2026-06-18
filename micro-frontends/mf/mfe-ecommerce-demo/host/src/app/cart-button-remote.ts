import {
  Component,
  ElementRef, Input,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { loadRemote } from '@module-federation/enhanced/runtime';
import * as React from 'react';
import type { ComponentType } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { registerOrderRemote } from './order-remote-runtime';

interface CartButtonProps {
  initialCount?: number;
}

@Component({
  selector: 'app-cart-button-remote',
  template: `<div class="cart-button-remote" #cartButtonRemote></div>`,
})
export class CartButtonRemote implements OnInit, OnDestroy {
  @Input() label!: string;
  @ViewChild('cartButtonRemote', { static: true })
  private cartButtonRemote!: ElementRef<HTMLElement>;

  private root?: Root;

  async ngOnInit() {
    registerOrderRemote();

    const cartButtonModule = await loadRemote<{
      default: ComponentType<CartButtonProps>;
    }>('order/CartButton');
    const CartButton = cartButtonModule?.default;

    if (!CartButton) {
      throw new Error('Order remote did not expose a CartButton component.');
    }

    this.root = createRoot(this.cartButtonRemote.nativeElement);
    this.root.render(React.createElement(CartButton, { initialCount: 3 }));
  }

  ngOnDestroy() {
    this.root?.unmount();
  }
}
