import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutUsComponentTs } from './about-us.component.ts';

describe('AboutUsComponentTs', () => {
  let component: AboutUsComponentTs;
  let fixture: ComponentFixture<AboutUsComponentTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutUsComponentTs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutUsComponentTs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
