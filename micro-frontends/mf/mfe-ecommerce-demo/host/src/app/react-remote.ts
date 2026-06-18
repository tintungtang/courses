import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { loadRemote } from '@module-federation/enhanced/runtime';
import * as React from 'react';
import type { ComponentType } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { registerOrderRemote } from './order-remote-runtime';

@Component({
  selector: 'app-react-remote',
  template: `<div class="react-remote" #reactRemote></div>`,
})
export class ReactRemote implements OnInit, OnDestroy {
  @ViewChild('reactRemote', { static: true })
  private reactRemote!: ElementRef<HTMLElement>;

  private root?: Root;

  async ngOnInit() {
    // Module Federation wiring: register and load the React component exposed by the order remote.
    registerOrderRemote();

    const orderModule = await loadRemote<{ default: ComponentType }>(
      'order/Module',
    );
    const OrderApp = orderModule?.default;

    if (!OrderApp) {
      throw new Error('Order remote did not expose a default React component.');
    }

    this.root = createRoot(this.reactRemote.nativeElement);
    this.root.render(React.createElement(OrderApp));
  }

  ngOnDestroy() {
    this.root?.unmount();
  }
}
