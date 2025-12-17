import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieSearchComponentComponent } from './movie-search-component.component';

describe('MovieSearchComponentComponent', () => {
  let component: MovieSearchComponentComponent;
  let fixture: ComponentFixture<MovieSearchComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MovieSearchComponentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MovieSearchComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
