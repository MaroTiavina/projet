import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchEstablishment } from './search-establishment';

describe('SearchEstablishment', () => {
  let component: SearchEstablishment;
  let fixture: ComponentFixture<SearchEstablishment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchEstablishment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchEstablishment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
