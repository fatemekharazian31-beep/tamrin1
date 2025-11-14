import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TamasPage } from './tamas-page';

describe('TamasPage', () => {
  let component: TamasPage;
  let fixture: ComponentFixture<TamasPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TamasPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TamasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
