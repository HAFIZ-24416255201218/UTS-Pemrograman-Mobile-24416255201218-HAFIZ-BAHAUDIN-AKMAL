import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZakatPertanianPage } from './zakat-pertanian.page';

describe('ZakatPertanianPage', () => {
  let component: ZakatPertanianPage;
  let fixture: ComponentFixture<ZakatPertanianPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZakatPertanianPage ]
    }).compileComponents();

    fixture = TestBed.createComponent(ZakatPertanianPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
