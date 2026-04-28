import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BelajarPage } from './belajar.page';

describe('BelajarPage', () => {
  let component: BelajarPage;
  let fixture: ComponentFixture<BelajarPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BelajarPage ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BelajarPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
