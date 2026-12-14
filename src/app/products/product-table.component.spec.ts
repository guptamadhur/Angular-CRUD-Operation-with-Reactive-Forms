import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Subject } from 'rxjs';
import { Product } from './product';
import { ProductService } from './product.service';
import { ProductListComponent } from './product-table.component';
import { ProductModule } from './product.module';

it('renders products that arrive after the initial view', async () => {
  const results = new Subject<Product[]>();
  TestBed.configureTestingModule({
    imports: [ProductModule],
    providers: [
      provideRouter([]),
      { provide: ProductService, useValue: { getProducts: () => results } }
    ]
  });
  const fixture = TestBed.createComponent(ProductListComponent);
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector('tbody')).toBeNull();
  results.next([{ id: 1, productName: 'Hammer', starRating: 3 } as Product]);
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector('tbody').textContent).toContain('Hammer');
});
