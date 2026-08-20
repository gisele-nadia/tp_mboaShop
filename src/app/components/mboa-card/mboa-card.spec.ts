import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MboaCard } from './mboa-card';

describe('MboaCard', () => {
  let component: MboaCard;
  let fixture: ComponentFixture<MboaCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MboaCard],
    }).compileComponents();

    fixture = TestBed.createComponent(MboaCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
