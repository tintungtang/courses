import { Component } from '@angular/core';
import type { Product } from '@mfe-ecommerce-demo/shared/contracts';

@Component({
  selector: 'app-product-entry',
  template: `
    <section class="remote-page">
      <div class="remote-heading">
        <div>
          <p class="eyebrow">Product remote · Angular</p>
          <h1>Product Catalog</h1>
          <p class="intro">
            Inventory data is rendered inside the independently deployed
            Product micro-frontend.
          </p>
        </div>
        <span class="remote-badge">Remote: product</span>
      </div>

      <div class="product-table" aria-label="Product list">
        <div class="table-row table-head">
          <span>Product</span>
          <span>Category</span>
          <span>Price</span>
          <span>Stock</span>
        </div>
        @for (product of products; track product.name) {
          <article class="table-row">
            <strong>{{ product.name }}</strong>
            <span>{{ product.category }}</span>
            <span>{{ product.price }}</span>
            <span class="stock-pill" [class.low]="product.stockStatus === 'Low stock'">
              {{ product.stockStatus }}
            </span>
          </article>
        }
      </div>
    </section>
  `,
})
export class RemoteEntry {
  protected products: Product[] = [
    {
      id: 'prod-trail-backpack',
      name: 'Trail Backpack',
      category: 'Bags',
      price: '$89',
      stockStatus: 'In stock',
    },
    {
      id: 'prod-ceramic-mug-set',
      name: 'Ceramic Mug Set',
      category: 'Home',
      price: '$42',
      stockStatus: 'In stock',
    },
    {
      id: 'prod-desk-lamp',
      name: 'Desk Lamp',
      category: 'Office',
      price: '$64',
      stockStatus: 'Low stock',
    },
    {
      id: 'prod-wireless-charger',
      name: 'Wireless Charger',
      category: 'Electronics',
      price: '$38',
      stockStatus: 'In stock',
    },
    {
      id: 'prod-running-bottle',
      name: 'Running Bottle',
      category: 'Fitness',
      price: '$24',
      stockStatus: 'In stock',
    },
    {
      id: 'prod-noise-canceling-headphones',
      name: 'Noise-Canceling Headphones',
      category: 'Electronics',
      price: '$149',
      stockStatus: 'Low stock',
    },
  ];
}
