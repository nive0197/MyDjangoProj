import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyFavComp } from './my-fav-comp';

describe('MyFavComp', () => {
  let component: MyFavComp;
  let fixture: ComponentFixture<MyFavComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyFavComp],
    }).compileComponents();

    fixture = TestBed.createComponent(MyFavComp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
