import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BelajarJenisPage } from './belajar-jenis.page';

describe('BelajarJenisPage', () => {
  let component: BelajarJenisPage;
  let fixture: ComponentFixture<BelajarJenisPage>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [ BelajarJenisPage ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BelajarJenisPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
