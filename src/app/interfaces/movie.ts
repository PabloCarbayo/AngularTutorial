/**
 * Movie Interface - TypeScript Interface defining the data structure.
 * 
 * KEY CONCEPTS DEMONSTRATED:
 * - TypeScript Interfaces: Define shape of data without runtime overhead
 * - Type Safety: Compile-time checking prevents runtime errors
 * - Documentation: Properties are self-documenting with JSDoc comments
 * 
 * In MVC terms, this Interface is part of the MODEL layer,
 * defining the structure of data that flows through the application.
 * 
 * The properties map directly to the API response structure from:
 * https://api.sampleapis.com/movies/animation
 */
export interface Movie {
    /** Unique identifier for the movie (from API) */
    id: number;

    /** Movie title as displayed to users */
    title: string;

    /** Movie synopsis or description (optional - may not be present in API) */
    description?: string;

    /** URL to the movie poster image */
    posterURL: string;

    /** IMDb identifier used to construct links to the movie's IMDb page */
    imdbId: string;
}