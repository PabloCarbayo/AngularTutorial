# Movie Browser - Angular Tutorial

A simple yet robust **Movie Browser** application built with modern Angular (v20+) for academic purposes. This project demonstrates key architectural concepts and best practices in web development.

## 🎯 Project Purpose

This tutorial application is designed to teach **web architecture** concepts using Angular's latest features. It serves as a practical example of how to build scalable, maintainable Single Page Applications (SPAs).

---

## 🏗️ Architecture Overview

### What is Angular?

Angular is a **development platform and framework** built on TypeScript, designed for building scalable web applications. Unlike libraries that only handle the "View" layer (like React), Angular is a **comprehensive solution** that includes routing, form validation, HTTP client, and more—all out of the box.

### Component-Based Architecture

Angular applications are built as a **tree of components**, where each component encapsulates specific functionality and view:

```
App (Root Component)
└── MovieListComponent
    └── Movie Cards (rendered with @for)
```

### MVC/MVVM Pattern

This application follows the **Model-View-Controller** pattern:

| Layer | Implementation | File |
|-------|---------------|------|
| **Model** | TypeScript Interface + Service | `movie.ts`, `movie.service.ts` |
| **View** | HTML Template | `movie-list.component.html` |
| **Controller/ViewModel** | Component Class | `movie-list.component.ts` |

---

## 🔑 Key Concepts Demonstrated

### 1. Standalone Components

Modern Angular (v14+) allows components without NgModules:

```typescript
@Component({
  selector: 'app-movie-list',
  standalone: true,  // No NgModule required
  imports: [/* dependencies */],
  templateUrl: './movie-list.component.html'
})
```

### 2. Signals (Reactive State Management)

Signals are Angular's new reactive primitive, replacing complex RxJS patterns for component state:

```typescript
// Writable signals
movies = signal<Movie[]>([]);
isLoading = signal<boolean>(true);
searchTerm = signal<string>('');

// Computed signal - automatically updates when dependencies change
filteredMovies = computed(() => {
  const term = this.searchTerm().toLowerCase();
  return this.movies().filter(m => m.title.toLowerCase().includes(term));
});
```

**Benefits:**
- Synchronous and predictable
- No subscriptions to manage
- Zoneless-ready (better performance)
- Simple mental model

### 3. Modern Dependency Injection with `inject()`

The `inject()` function replaces constructor-based dependency injection:

```typescript
// Old way (constructor injection)
constructor(private movieService: MovieService) {}

// Modern way (inject function)
private movieService = inject(MovieService);
```

**Benefits:**
- Cleaner code
- Works better with inheritance
- Enables functional programming patterns

### 4. New Control Flow Syntax

Angular's new control flow replaces structural directives:

```html
<!-- Old: *ngIf -->
@if (isLoading()) {
  <div class="loading">Loading...</div>
}

<!-- Old: *ngFor -->
@for (movie of filteredMovies(); track movie.id) {
  <article class="movie-card">{{ movie.title }}</article>
} @empty {
  <p>No movies found</p>
}
```

**Benefits:**
- Better performance (track is required)
- More readable syntax
- Built-in `@empty` clause

### 5. Services and HTTP Client

Services handle data fetching, keeping components focused on presentation:

```typescript
@Injectable({ providedIn: 'root' })
export class MovieService {
  private http = inject(HttpClient);
  
  getMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(API_URL);
  }
}
```

---

## 📁 Project Structure

```
src/app/
├── app.config.ts           # Application-wide providers
├── app.ts                  # Root component
├── app.html                # Root template
├── app.css                 # Root styles
├── interfaces/
│   └── movie.ts            # Movie interface (Model)
├── services/
│   └── movie.service.ts    # Data fetching service (Model)
└── components/
    └── movie-list/
        ├── movie-list.component.ts    # Component logic (Controller)
        ├── movie-list.component.html  # Template (View)
        └── movie-list.component.css   # Styles
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v20.19+ or v22.12+
- **npm** (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd AngularTutorial

# Install dependencies
npm install

# Start development server
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload on file changes.

### Build for Production

```bash
npm run build
```

---

## 📚 Key Files Explained

### `app.config.ts`
Configures application-wide providers like `provideHttpClient()` and `provideRouter()`. This replaces the old `AppModule` approach.

### `movie.ts` (Interface)
Defines the data structure for movies using TypeScript's type system, ensuring compile-time type checking.

### `movie.service.ts`
Handles all HTTP operations. Uses `inject()` for HttpClient and returns Observables for async data.

### `movie-list.component.ts`
The main component demonstrating:
- Signal-based state management
- Computed signals for derived data
- Lifecycle hooks (`ngOnInit`)
- Event handling

### `movie-list.component.html`
Template showcasing:
- New `@if` and `@for` control flow
- Signal reading in templates (`movies()`)
- Property binding (`[src]`, `[value]`)
- Event binding (`(input)`)

---

## 🎨 Styling Approach

The application uses **vanilla CSS** with:
- CSS Custom Properties (variables) for theming
- CSS Grid for responsive layouts
- Flexbox for component alignment
- CSS transitions for smooth animations

---

## 📖 Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular Signals Guide](https://angular.dev/guide/signals)
- [Angular Control Flow](https://angular.dev/guide/templates/control-flow)
- [Angular CLI Reference](https://angular.dev/tools/cli)

---

## 📄 License

This project is for educational purposes.
