import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CateogirySectionComponent } from './cateogiry-section.component';

describe('CateogirySectionComponent', () => {
  let component: CateogirySectionComponent;
  let fixture: ComponentFixture<CateogirySectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CateogirySectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CateogirySectionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
