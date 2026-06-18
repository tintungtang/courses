import type { Order } from '@mfe-ecommerce-demo/shared/contracts';
import styles from './app.module.css';

export function App() {
  const orders: Order[] = [
    {
      id: 'order-1001',
      orderNumber: 'ORD-1001',
      customer: 'Avery Stone',
      total: '$153.00',
      status: 'Processing',
    },
    {
      id: 'order-1002',
      orderNumber: 'ORD-1002',
      customer: 'Mina Chen',
      total: '$42.00',
      status: 'Shipped',
    },
    {
      id: 'order-1003',
      orderNumber: 'ORD-1003',
      customer: 'Jordan Lee',
      total: '$64.00',
      status: 'Ready to ship',
    },
    {
      id: 'order-1004',
      orderNumber: 'ORD-1004',
      customer: 'Priya Patel',
      total: '$187.00',
      status: 'Delivered',
    },
    {
      id: 'order-1005',
      orderNumber: 'ORD-1005',
      customer: 'Noah Williams',
      total: '$62.00',
      status: 'Awaiting payment',
    },
  ];

  return (
    <section className={styles.remotePage}>
      <div className={styles.remoteHeading}>
        <div>
          <p className={styles.eyebrow}>Order remote · React</p>
          <h1>Order Queue</h1>
          <p className={styles.intro}>
            Fulfillment data is rendered inside the separately loaded Order
            micro-frontend.
          </p>
        </div>
        <span className={styles.remoteBadge}>Remote: order</span>
      </div>

      <div className={styles.orderTable} aria-label="Order list">
        <div className={`${styles.tableRow} ${styles.tableHead}`}>
          <span>Order number</span>
          <span>Customer</span>
          <span>Total</span>
          <span>Status</span>
        </div>
        {orders.map((order) => (
          <article className={styles.tableRow} key={order.id}>
            <strong>{order.orderNumber}</strong>
            <span>{order.customer}</span>
            <span>{order.total}</span>
            <span className={styles.statusPill}>{order.status}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default App;
