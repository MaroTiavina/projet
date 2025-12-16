import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstablishmentDetails } from './establishment-details';

describe('EstablishmentDetails', () => {
  let component: EstablishmentDetails;
  let fixture: ComponentFixture<EstablishmentDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstablishmentDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstablishmentDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
