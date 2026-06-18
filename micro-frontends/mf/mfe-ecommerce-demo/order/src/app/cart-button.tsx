import { useState } from 'react';
import styles from './app.module.css';

export interface CartButtonProps {
  initialCount?: number;
}

export function CartButton({ initialCount = 3 }: CartButtonProps) {
  const [count, setCount] = useState(initialCount);

  return (
    <button
      className={styles.cartButton}
      type="button"
      aria-label={`Cart with ${count} items`}
      onClick={() => setCount((currentCount) => currentCount + 1)}
    >
      <span className={styles.cartIcon} aria-hidden="true" />
      <span>Cart</span>
      <strong>{count}</strong>
    </button>
  );
}

export default CartButton;
