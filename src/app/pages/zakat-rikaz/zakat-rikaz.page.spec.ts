import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZakatRikazPage } from './zakat-rikaz.page';

describe('ZakatRikazPage', () => {
  let component: ZakatRikazPage;
  let fixture: ComponentFixture<ZakatRikazPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZakatRikazPage ]
    }).compileComponents();

    fixture = TestBed.createComponent(ZakatRikazPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
