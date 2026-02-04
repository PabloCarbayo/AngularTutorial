import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movie } from '../interfaces/movie';

/**
 * MovieService - A Service demonstrating Angular's Dependency Injection pattern.
 * 
 * KEY CONCEPTS DEMONSTRATED:
 * - @Injectable decorator: Marks class as available for DI
 * - providedIn: 'root': Tree-shakable singleton (removed if unused)
 * - inject() function: Modern DI approach replacing constructor injection
 * - Separation of Concerns: Data fetching logic isolated from components
 * 
 * In MVC terms, this Service acts as part of the MODEL layer,
 * handling data operations and business logic.
 */
@Injectable({
    providedIn: 'root'  // Singleton instance, available application-wide
})
export class MovieService {

    /** Base URL of the animation movies API endpoint */
    private readonly API_URL = 'https://api.sampleapis.com/movies/animation';

    /**
     * HttpClient injection using inject() function.
     * 
     * The HttpClient is provided by provideHttpClient() in app.config.ts.
     * Using inject() instead of constructor injection is the modern approach
     * that works better with standalone components and functional patterns.
     */
    private http = inject(HttpClient);

    /**
     * Fetches the complete list of animation movies from the external API.
     * 
     * Returns an Observable that emits the array of movies.
     * The Observable pattern allows for:
     * - Lazy execution (HTTP call only happens on subscribe)
     * - Cancellation support
     * - Easy error handling
     * 
     * @returns Observable<Movie[]> - Stream that emits movie data
     */
    getMovies(): Observable<Movie[]> {
        return this.http.get<Movie[]>(this.API_URL);
    }
}
