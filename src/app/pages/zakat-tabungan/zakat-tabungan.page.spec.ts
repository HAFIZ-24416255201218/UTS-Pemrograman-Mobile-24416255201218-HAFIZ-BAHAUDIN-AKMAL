import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZakatTabunganPage } from './zakat-tabungan.page';

describe('ZakatTabunganPage', () => {
  let component: ZakatTabunganPage;
  let fixture: ComponentFixture<ZakatTabunganPage>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [ ZakatTabunganPage ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ZakatTabunganPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
