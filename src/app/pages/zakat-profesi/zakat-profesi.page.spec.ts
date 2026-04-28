import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZakatProfesiPage } from './zakat-profesi.page';

describe('ZakatProfesiPage', () => {
  let component: ZakatProfesiPage;
  let fixture: ComponentFixture<ZakatProfesiPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZakatProfesiPage ]
    }).compileComponents();

    fixture = TestBed.createComponent(ZakatProfesiPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
