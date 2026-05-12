import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrizacHome } from './crizac-home';

describe('CrizacHome', () => {
  let component: CrizacHome;
  let fixture: ComponentFixture<CrizacHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrizacHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrizacHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
