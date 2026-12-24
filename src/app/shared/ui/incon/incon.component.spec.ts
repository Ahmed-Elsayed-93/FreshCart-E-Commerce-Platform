import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InconComponent } from './incon.component';

describe('InconComponent', () => {
  let component: InconComponent;
  let fixture: ComponentFixture<InconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InconComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InconComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
