import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZakatPerakPage } from './zakat-perak.page';

describe('ZakatPerakPage', () => {
  let component: ZakatPerakPage;
  let fixture: ComponentFixture<ZakatPerakPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZakatPerakPage ]
    }).compileComponents();

    fixture = TestBed.createComponent(ZakatPerakPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
