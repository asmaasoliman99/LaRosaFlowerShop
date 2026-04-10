import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiProduct } from './api-product';

describe('ApiProduct', () => {
  let component: ApiProduct;
  let fixture: ComponentFixture<ApiProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApiProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
