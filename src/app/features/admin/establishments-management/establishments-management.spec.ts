import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstablishmentsManagement } from './establishments-management';

describe('EstablishmentsManagement', () => {
  let component: EstablishmentsManagement;
  let fixture: ComponentFixture<EstablishmentsManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstablishmentsManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstablishmentsManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
