import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DalilPage } from './dalil.page';

describe('DalilPage', () => {
  let component: DalilPage;
  let fixture: ComponentFixture<DalilPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DalilPage ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DalilPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
