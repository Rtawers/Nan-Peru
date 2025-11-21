import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaymentQrPage } from './payment-qr.page';

describe('PaymentQrPage', () => {
  let component: PaymentQrPage;
  let fixture: ComponentFixture<PaymentQrPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentQrPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
