import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZakatPerdaganganPage } from './zakat-perdagangan.page';

describe('ZakatPerdaganganPage', () => {
  let component: ZakatPerdaganganPage;
  let fixture: ComponentFixture<ZakatPerdaganganPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZakatPerdaganganPage ]
    }).compileComponents();

    fixture = TestBed.createComponent(ZakatPerdaganganPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
