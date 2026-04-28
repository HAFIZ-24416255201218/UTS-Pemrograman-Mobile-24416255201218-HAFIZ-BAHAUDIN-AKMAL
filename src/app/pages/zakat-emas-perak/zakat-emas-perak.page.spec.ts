import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZakatEmasPeakPage } from './zakat-emas-perak.page';

describe('ZakatEmasPeakPage', () => {
  let component: ZakatEmasPeakPage;
  let fixture: ComponentFixture<ZakatEmasPeakPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZakatEmasPeakPage ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZakatEmasPeakPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
