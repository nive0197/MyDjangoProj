import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SongComp } from './song-comp';

describe('SongComp', () => {
  let component: SongComp;
  let fixture: ComponentFixture<SongComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SongComp],
    }).compileComponents();

    fixture = TestBed.createComponent(SongComp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
