import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LaporanPage } from './laporan.page';

describe('LaporanPage', () => {
  let component: LaporanPage;
  let fixture: ComponentFixture<LaporanPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LaporanPage ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LaporanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
