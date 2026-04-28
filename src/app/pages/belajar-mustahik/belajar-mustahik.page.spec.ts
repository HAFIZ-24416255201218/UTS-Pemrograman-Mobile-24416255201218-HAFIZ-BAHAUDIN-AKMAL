import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BelajarMustahikPage } from './belajar-mustahik.page';

describe('BelajarMustahikPage', () => {
  let component: BelajarMustahikPage;
  let fixture: ComponentFixture<BelajarMustahikPage>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [ BelajarMustahikPage ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BelajarMustahikPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
