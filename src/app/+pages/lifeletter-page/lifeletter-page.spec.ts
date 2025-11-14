import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LifeletterPage } from './lifeletter-page';

describe('LifeletterPage', () => {
  let component: LifeletterPage;
  let fixture: ComponentFixture<LifeletterPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LifeletterPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LifeletterPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
