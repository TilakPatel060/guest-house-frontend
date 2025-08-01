import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuesthouseComponent } from './guest-house-master.component';

describe('GuesthouseComponent', () => {
  let component: GuesthouseComponent;
  let fixture: ComponentFixture<GuesthouseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GuesthouseComponent]
    });
    fixture = TestBed.createComponent(GuesthouseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
