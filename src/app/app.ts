import { Component } from '@angular/core';
import { MovieListComponent } from './components/movie-list/movie-list.component';

/**
 * AppComponent - Root Component of the Angular application.
 * 
 * KEY CONCEPTS DEMONSTRATED:
 * - Root Component: Entry point of the component tree
 * - Standalone Component: Self-contained, no NgModule required
 * - Component Imports: Directly import child components in 'imports' array
 * 
 * Every Angular application has a root component that serves as
 * the container for the entire component tree. This component is
 * bootstrapped in main.ts using bootstrapApplication().
 */
@Component({
  selector: 'app-root',      // HTML tag: <app-root></app-root>
  standalone: true,          // No NgModule dependency
  imports: [MovieListComponent],  // Child components used in template
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { }
