import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BelajarSyaratPage } from './belajar-syarat.page';

describe('BelajarSyaratPage', () => {
  let component: BelajarSyaratPage;
  let fixture: ComponentFixture<BelajarSyaratPage>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [ BelajarSyaratPage ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BelajarSyaratPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
