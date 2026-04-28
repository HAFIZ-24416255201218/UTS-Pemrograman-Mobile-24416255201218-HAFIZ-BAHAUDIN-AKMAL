import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZakatTernakPage } from './zakat-ternak.page';

describe('ZakatTernakPage', () => {
  let component: ZakatTernakPage;
  let fixture: ComponentFixture<ZakatTernakPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZakatTernakPage ]
    }).compileComponents();

    fixture = TestBed.createComponent(ZakatTernakPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
