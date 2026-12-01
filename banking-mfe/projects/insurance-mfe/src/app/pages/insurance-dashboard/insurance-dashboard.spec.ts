import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InsuranceDashboard } from './insurance-dashboard';

describe('InsuranceDashboard', () => {
  let component: InsuranceDashboard;
  let fixture: ComponentFixture<InsuranceDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsuranceDashboard]
    })
      .compileComponents();

    fixture = TestBed.createComponent(InsuranceDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
