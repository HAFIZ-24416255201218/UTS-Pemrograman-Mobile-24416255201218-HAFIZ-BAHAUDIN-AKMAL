import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BelajarNisabPage } from './belajar-nisab.page';

describe('BelajarNisabPage', () => {
  let component: BelajarNisabPage;
  let fixture: ComponentFixture<BelajarNisabPage>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [ BelajarNisabPage ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BelajarNisabPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
