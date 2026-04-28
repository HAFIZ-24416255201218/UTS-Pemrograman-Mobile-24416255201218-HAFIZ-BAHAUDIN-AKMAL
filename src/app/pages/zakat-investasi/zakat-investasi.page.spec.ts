import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZakatInvestasiPage } from './zakat-investasi.page';

describe('ZakatInvestasiPage', () => {
  let component: ZakatInvestasiPage;
  let fixture: ComponentFixture<ZakatInvestasiPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZakatInvestasiPage ]
    }).compileComponents();

    fixture = TestBed.createComponent(ZakatInvestasiPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
