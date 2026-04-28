import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TataCaraPage } from './tata-cara.page';

describe('TataCaraPage', () => {
  let component: TataCaraPage;
  let fixture: ComponentFixture<TataCaraPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TataCaraPage ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TataCaraPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
