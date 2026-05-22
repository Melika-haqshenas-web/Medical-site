import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurLegacy } from './our-legacy';

describe('OurLegacy', () => {
  let component: OurLegacy;
  let fixture: ComponentFixture<OurLegacy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurLegacy],
    }).compileComponents();

    fixture = TestBed.createComponent(OurLegacy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
