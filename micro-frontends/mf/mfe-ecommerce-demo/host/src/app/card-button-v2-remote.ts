import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { loadRemote } from '@module-federation/enhanced/runtime';
import { registerOrderRemote } from './order-remote-runtime';

@Component({
  selector: 'app-card-button-v2-remote',
  template: `<span #cardButtonV2Remote></span>`,
})
export class CardButtonV2Remote implements OnInit, OnDestroy {
  @ViewChild('cardButtonV2Remote', { static: true })
  private cardButtonV2Remote!: ElementRef<HTMLElement>;

  private element?: HTMLElement;

  async ngOnInit() {
    try {
      registerOrderRemote();
      await loadRemote('order/CardButtonV2');

      this.element = document.createElement('order-card-button-v2');
      this.element.setAttribute('initial-count', '3');
      this.element.setAttribute('label', 'Cart');
      this.cardButtonV2Remote.nativeElement.append(this.element);
    } catch (error) {
      console.error('Failed to load order/CardButtonV2 remote.', error);
    }
  }

  ngOnDestroy() {
    this.element?.remove();
  }
}
