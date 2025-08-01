import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingsComponent } from './pendings.component';

describe('PendingsComponent', () => {
  let component: PendingsComponent;
  let fixture: ComponentFixture<PendingsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PendingsComponent]
    });
    fixture = TestBed.createComponent(PendingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
