import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BelajarHikmahPage } from './belajar-hikmah.page';

describe('BelajarHikmahPage', () => {
  let component: BelajarHikmahPage;
  let fixture: ComponentFixture<BelajarHikmahPage>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [ BelajarHikmahPage ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BelajarHikmahPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
