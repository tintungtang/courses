declare module 'product/Routes' {
  import type { Route } from '@angular/router';

  export const remoteRoutes: Route[];
}

declare module 'order/Module' {
  import type { ComponentType } from 'react';

  const OrderApp: ComponentType;
  export default OrderApp;
}

declare module 'order/CartButton' {
  import type { ComponentType } from 'react';

  interface CartButtonProps {
    initialCount?: number;
  }

  const CartButton: ComponentType<CartButtonProps>;
  export default CartButton;
}

declare module 'order/CardButtonV2' {
  export const CARD_BUTTON_V2_TAG_NAME: 'order-card-button-v2';

  export class CardButtonV2Element extends HTMLElement {}

  export function defineCardButtonV2Element(): void;

  export default CardButtonV2Element;
}
