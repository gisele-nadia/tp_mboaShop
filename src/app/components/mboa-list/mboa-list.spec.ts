import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MboaList } from './mboa-list';

describe('MboaList', () => {
  let component: MboaList;
  let fixture: ComponentFixture<MboaList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MboaList],
    }).compileComponents();

    fixture = TestBed.createComponent(MboaList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
