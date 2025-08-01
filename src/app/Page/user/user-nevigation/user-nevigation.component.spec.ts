import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserNevigationComponent } from './user-nevigation.component';

describe('UserNevigationComponent', () => {
  let component: UserNevigationComponent;
  let fixture: ComponentFixture<UserNevigationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserNevigationComponent]
    });
    fixture = TestBed.createComponent(UserNevigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
