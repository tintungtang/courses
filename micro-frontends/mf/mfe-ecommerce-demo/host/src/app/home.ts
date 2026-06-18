import { Component } from '@angular/core';
import type { Order, Product } from '@mfe-ecommerce-demo/shared/contracts';

interface DashboardMetric {
  value: number;
  label: string;
}

@Component({
  selector: 'app-home',
  template: `
    <section class="page-panel">
      <p class="eyebrow">Host Angular app</p>
      <h1>Ecommerce Dashboard</h1>
      <p>
        This host owns the shared ecommerce layout and loads each business
        area from an independent micro-frontend.
      </p>

      <div class="dashboard-grid" aria-label="Demo application summary">
        @for (metric of metrics; track metric.label) {
          <article class="metric-card">
            <strong>{{ metric.value }}</strong>
            <span>{{ metric.label }}</span>
          </article>
        }
      </div>
    </section>
  `,
})
export class Home {
  private readonly productRemoteItems: Pick<Product, 'id'>[] = [
    { id: 'prod-trail-backpack' },
    { id: 'prod-ceramic-mug-set' },
    { id: 'prod-desk-lamp' },
    { id: 'prod-wireless-charger' },
    { id: 'prod-running-bottle' },
    { id: 'prod-noise-canceling-headphones' },
  ];

  private readonly orderRemoteItems: Pick<Order, 'id'>[] = [
    { id: 'order-1001' },
    { id: 'order-1002' },
    { id: 'order-1003' },
    { id: 'order-1004' },
    { id: 'order-1005' },
  ];

  protected readonly metrics: DashboardMetric[] = [
    {
      value: 1,
      label: 'Angular host shell',
    },
    {
      value: this.productRemoteItems.length,
      label: 'Products from Product remote',
    },
    {
      value: this.orderRemoteItems.length,
      label: 'Orders from Order remote',
    },
  ];
}
