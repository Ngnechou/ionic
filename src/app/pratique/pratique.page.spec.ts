import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PratiquePage } from './pratique.page';

describe('PratiquePage', () => {
  let component: PratiquePage;
  let fixture: ComponentFixture<PratiquePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PratiquePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
