import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZakatEmasPage } from './zakat-emas.page';

describe('ZakatEmasPage', () => {
  let component: ZakatEmasPage;
  let fixture: ComponentFixture<ZakatEmasPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZakatEmasPage ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZakatEmasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
