import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BelajarPengertianPage } from './belajar-pengertian.page';

describe('BelajarPengertianPage', () => {
  let component: BelajarPengertianPage;
  let fixture: ComponentFixture<BelajarPengertianPage>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [ BelajarPengertianPage ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BelajarPengertianPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
