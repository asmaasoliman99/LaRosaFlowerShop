import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cardshop } from './cardshop';

describe('Cardshop', () => {
  let component: Cardshop;
  let fixture: ComponentFixture<Cardshop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cardshop]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cardshop);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
