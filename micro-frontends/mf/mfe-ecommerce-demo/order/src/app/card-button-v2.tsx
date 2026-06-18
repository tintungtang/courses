import { useState } from 'react';
import * as ReactDOM from 'react-dom/client';

export const CARD_BUTTON_V2_TAG_NAME = 'order-card-button-v2';

export interface CardButtonV2Props {
  initialCount?: number;
  label?: string;
  onActivate?: (count: number) => void;
}

export function CardButtonV2({
  initialCount = 3,
  label = 'Cart',
  onActivate,
}: CardButtonV2Props) {
  const [count, setCount] = useState(initialCount);

  const increment = () => {
    setCount((currentCount) => {
      const nextCount = currentCount + 1;
      onActivate?.(nextCount);
      return nextCount;
    });
  };

  return (
    <>
      <style>{`
        :host {
          display: inline-flex;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        button {
          align-items: center;
          background: #25324a;
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 8px;
          color: #ffffff;
          cursor: pointer;
          display: inline-flex;
          font: inherit;
          font-size: 0.88rem;
          font-weight: 800;
          gap: 0.5rem;
          min-height: 40px;
          padding: 0.5rem 0.7rem;
        }

        button:hover {
          background: #1d8f89;
        }

        button:focus-visible {
          outline: 3px solid #f7d66f;
          outline-offset: 2px;
        }

        .icon {
          border: 2px solid currentColor;
          border-radius: 2px 2px 5px 5px;
          display: inline-block;
          height: 0.9rem;
          position: relative;
          width: 1rem;
        }

        .icon::before {
          border: 2px solid currentColor;
          border-bottom: 0;
          border-radius: 999px 999px 0 0;
          content: '';
          height: 0.38rem;
          left: 0.17rem;
          position: absolute;
          top: -0.45rem;
          width: 0.5rem;
        }

        strong {
          align-items: center;
          background: #ffffff;
          border-radius: 999px;
          color: #17645f;
          display: inline-flex;
          font-size: 0.78rem;
          height: 1.45rem;
          justify-content: center;
          min-width: 1.45rem;
          padding: 0 0.25rem;
        }
      `}</style>
      <button
        type="button"
        aria-label={`${label} with ${count} items`}
        onClick={increment}
      >
        <span className="icon" aria-hidden="true" />
        <span>{label}</span>
        <strong>{count}</strong>
      </button>
    </>
  );
}

function parseInitialCount(value: string | null) {
  if (!value) {
    return 3;
  }

  const count = Number(value);
  return Number.isFinite(count) && count >= 0 ? count : 3;
}

export class CardButtonV2Element extends HTMLElement {
  static get observedAttributes() {
    return ['initial-count', 'label'];
  }

  private reactRoot?: ReactDOM.Root;
  private shadowRootRef: ShadowRoot;

  constructor() {
    super();
    this.shadowRootRef = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  disconnectedCallback() {
    this.reactRoot?.unmount();
    this.reactRoot = undefined;
  }

  attributeChangedCallback() {
    this.render();
  }

  private render() {
    if (!this.isConnected) {
      return;
    }

    this.reactRoot ??= ReactDOM.createRoot(this.shadowRootRef);

    const initialCount = parseInitialCount(
      this.getAttribute('initial-count'),
    );
    const label = this.getAttribute('label') || 'Cart';

    this.reactRoot.render(
      <CardButtonV2
        key={`${initialCount}-${label}`}
        initialCount={initialCount}
        label={label}
        onActivate={(count) => {
          this.dispatchEvent(
            new CustomEvent('card-button-v2-activate', {
              bubbles: true,
              composed: true,
              detail: { count },
            }),
          );
        }}
      />,
    );
  }
}

export function defineCardButtonV2Element() {
  if (!customElements.get(CARD_BUTTON_V2_TAG_NAME)) {
    customElements.define(CARD_BUTTON_V2_TAG_NAME, CardButtonV2Element);
  }
}

defineCardButtonV2Element();

export default CardButtonV2Element;
