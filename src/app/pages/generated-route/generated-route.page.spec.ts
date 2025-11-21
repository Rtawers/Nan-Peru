import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GeneratedRoutePage } from './generated-route.page';

describe('GeneratedRoutePage', () => {
  let component: GeneratedRoutePage;
  let fixture: ComponentFixture<GeneratedRoutePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GeneratedRoutePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
