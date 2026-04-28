import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZakatFitrahPage } from './zakat-fitrah.page';

describe('ZakatFitrahPage', () => {
  let component: ZakatFitrahPage;
  let fixture: ComponentFixture<ZakatFitrahPage>;

  beforeEach(async() => {
    await TestBed.configureTestingModule({
      declarations: [ ZakatFitrahPage ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ZakatFitrahPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
