import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { Movie } from '../../interfaces/movie';
import { MovieService } from '../../services/movie.service';

/**
 * MovieListComponent - A Standalone Component demonstrating modern Angular patterns.
 * 
 * KEY CONCEPTS DEMONSTRATED:
 * - Standalone Components: No NgModule required (standalone: true)
 * - Signals: Reactive state management without RxJS complexity
 * - Computed Signals: Derived state that auto-updates when dependencies change
 * - inject() function: Modern dependency injection replacing constructor injection
 * - New Control Flow: @if, @for syntax replacing *ngIf, *ngFor directives
 */
@Component({
    selector: 'app-movie-list',
    standalone: true,  // No NgModule needed - component is self-contained
    templateUrl: './movie-list.component.html',
    styleUrl: './movie-list.component.css'
})
export class MovieListComponent implements OnInit {

    /**
     * SERVICE INJECTION using inject() function.
     * This is the modern approach (Angular 14+) replacing constructor-based DI.
     * Benefits: cleaner code, works with inheritance, enables functional patterns.
     */
    private movieService = inject(MovieService);

    /**
     * SIGNALS - Angular's reactive primitive for state management.
     * Signals are synchronous, don't require subscriptions, and integrate
     * seamlessly with Angular's change detection (zoneless-ready).
     */

    /** Holds the complete list of movies fetched from the API */
    movies = signal<Movie[]>([]);

    /** Loading state indicator - true while fetching data */
    isLoading = signal<boolean>(true);

    /** Error message signal - null when no error, string when error occurs */
    errorMessage = signal<string | null>(null);

    /** Search term entered by the user for filtering movies */
    searchTerm = signal<string>('');

    /**
     * COMPUTED SIGNAL - Derived state that automatically recalculates
     * when any of its dependencies (movies or searchTerm) change.
     * 
     * This replaces complex RxJS combineLatest/map patterns with
     * simple, synchronous, and performant computed values.
     */
    filteredMovies = computed(() => {
        const term = this.searchTerm().toLowerCase().trim();
        if (!term) {
            return this.movies();
        }
        return this.movies().filter(movie =>
            movie.title.toLowerCase().includes(term)
        );
    });

    /**
     * Event handler for the search input.
     * Updates the searchTerm signal, which triggers filteredMovies recalculation.
     * @param event - The DOM input event
     */
    onSearch(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.searchTerm.set(input.value);
    }

    /**
     * LIFECYCLE HOOK - ngOnInit runs after component initialization.
     * Used here to trigger the initial data fetch from the service.
     */
    ngOnInit(): void {
        this.loadMovies();
    }

    /**
     * Fetches movies from the MovieService and updates component signals.
     * 
     * NOTE: While we use subscribe() here for the HTTP call, the component
     * state is managed entirely with Signals, not Observables. This pattern
     * keeps the reactive complexity in services while components stay simple.
     */
    private loadMovies(): void {
        this.movieService.getMovies().subscribe({
            next: (movies) => {
                this.movies.set(movies);      // Update signal with data
                this.isLoading.set(false);    // Mark loading complete
            },
            error: (err) => {
                console.error('Error loading movies:', err);
                this.errorMessage.set('Could not load movies. Please try again later.');
                this.isLoading.set(false);
            }
        });
    }
}
