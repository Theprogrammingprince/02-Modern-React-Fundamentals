# Airbnb Experience Platform

A modern React-based vacation rental discovery and booking platform built with Next.js, TypeScript, and Tailwind CSS.

## Project Overview

This project demonstrates advanced React fundamentals including:
- **useReducer** for complex state management in booking flows
- **Custom Hooks** for data fetching, geolocation, payment processing, and property search
- **Context API** for global state management (theme, filters, favorites)
- **Controlled Components** with proper prop lifting
- **Immutable State Updates** and functional programming patterns

## Features

- **Property Discovery**: Browse and search vacation rental properties with advanced filtering
- **Dynamic Filtering**: Real-time filtering by location, price, rating, and property type
- **Multi-Step Booking**: Guided booking experience with guest selection, date picking, and payment
- **Theme Toggle**: Light/Dark mode support with localStorage persistence
- **Wishlist Management**: Save favorite properties
- **Responsive Design**: Mobile-first design that works on all screen sizes

## Project Structure

```
src/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Home page with search
│   ├── globals.css              # Global styles
│   ├── booking/page.tsx         # Booking flow page
│   ├── profile/page.tsx         # User profile page
│   ├── property/[id]/page.tsx   # Property details page
│   └── wishlist/page.tsx        # Saved properties page
├── components/                   # Reusable components
│   ├── booking/                 # Booking flow components
│   │   ├── BookingForm.tsx      # Multi-step booking form (useReducer)
│   │   ├── DatePicker.tsx       # Controlled date input
│   │   ├── GuestSelector.tsx    # Guest count selector
│   │   ├── PaymentForm.tsx      # Controlled payment inputs
│   │   └── PriceCalculator.tsx  # Booking cost calculator
│   ├── property/                # Property display components
│   │   ├── PropertyCard.tsx     # Property preview card
│   │   ├── PropertyDetails.tsx  # Full property information
│   │   ├── PropertyGallery.tsx  # Image gallery
│   │   ├── PropertyMap.tsx      # Location map
│   │   └── PropertyReviews.tsx  # User reviews section
│   ├── search/                  # Search and filter components
│   │   ├── MapView.tsx          # Map-based property search
│   │   ├── SavedSearches.tsx    # Saved search filters
│   │   ├── SearchFilters.tsx    # Advanced filter panel
│   │   └── SearchResults.tsx    # Filtered property listing
│   ├── shared/                  # Shared UI components
│   │   ├── Button.tsx           # Reusable button
│   │   ├── ErrorBoundary.tsx    # Error handling
│   │   ├── LoadingSpinner.tsx   # Loading indicator
│   │   ├── Modal.tsx            # Modal dialog
│   │   ├── NavBar.tsx           # Navigation with theme toggle
│   │   └── Toast.tsx            # Toast notifications
│   └── user/                    # User-related components
│       ├── BookingHistory.tsx   # Past bookings
│       ├── ReviewSystem.tsx     # Review management
│       ├── UserProfile.tsx      # User account info
│       └── Wishlist.tsx         # Saved properties list
├── context/                      # Context providers
│   ├── AppContext.tsx           # Global app state (theme, favorites)
│   └── SearchContext.tsx        # Search filters state
└── hooks/                        # Custom React hooks
    ├── useBookingForm.tsx       # useReducer-based booking state
    ├── useFetch.tsx             # Data fetching with loading/error
    ├── useGeolocation.tsx       # Browser geolocation API
    ├── useLocalStorage.tsx      # Persist data to localStorage
    ├── usePaymentFlow.tsx       # Payment processing flow
    └── usePropertySearch.tsx    # Property search logic
```

## Getting Started

### Prerequisites
- Node.js 18+ or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Build for Production

```bash
npm run build
npm run start
```

## Key Implementation Details

### 1. useReducer in Booking Flow

The `useBookingForm` hook demonstrates complex state management using `useReducer`:

```typescript
// src/hooks/useBookingForm.tsx
const [formData, dispatch] = useReducer(bookingReducer, initialState);

// Reducer handles immutable updates:
case "SET_DATES":
  return { ...state, dates: action.payload };
```

**Benefits**:
- Predictable state updates through actions
- Easier to test state transitions
- Clear audit trail of state changes

### 2. Custom Hooks

#### useFetch
Handles HTTP requests with automatic loading and error states:
```typescript
const { data, loading, error } = useFetch<Property[]>(url);
```

#### usePropertySearch
Advanced search functionality with filtering:
```typescript
const { results, loading, search } = usePropertySearch();
await search("Paris", { minPrice: 100, maxPrice: 500 });
```

#### useGeolocation
Browser geolocation API wrapper:
```typescript
const { coordinates, loading, error } = useGeolocation();
```

#### usePaymentFlow
Complete payment processing state machine:
```typescript
const { step, processPayment, error } = usePaymentFlow();
await processPayment(totalAmount);
```

### 3. Controlled Components

All form inputs are fully controlled with `value` and `onChange`:

**DatePicker (Lifted State)**:
```typescript
<DatePicker 
  checkIn={formData.dates.checkIn}
  checkOut={formData.dates.checkOut}
  onChange={updateDates}
/>
```

**PaymentForm (Controlled Inputs)**:
```typescript
<input
  value={cardNumber}
  onChange={(e) => onChange(e.target.value, expiry, cvv)}
/>
```

### 4. Context API for Global State

**AppContext**: Theme, favorites
**SearchContext**: Real-time filter state that SearchResults listens to

```typescript
// Change filters in SearchFilters
updateFilters({ location: "Paris" });

// SearchResults automatically re-filters
const filteredResults = useMemo(() => {
  return mockResults.filter(p => 
    p.location.includes(filters.location)
  );
}, [filters]);
```

### 5. Dark Mode Implementation

Theme toggle is stored in localStorage and applied to `<html>` element:

```typescript
// Toggle theme
const toggleTheme = () => {
  setTheme(prev => prev === "light" ? "dark" : "light");
};

// Apply to DOM
const applyTheme = (selectedTheme) => {
  document.documentElement.classList.add("dark");
};
```

## Technology Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API + useReducer + Custom Hooks
- **APIs**: Fetch API, Geolocation API, LocalStorage API

## Advanced React Patterns Used

| Pattern | Location | Purpose |
|---------|----------|---------|
| **useReducer** | `useBookingForm.tsx` | Complex state transitions |
| **useCallback** | `usePaymentFlow.tsx`, `SearchContext.tsx` | Memoized callbacks |
| **useMemo** | `SearchResults.tsx` | Filtered results optimization |
| **useContext** | `AppContext.tsx`, `SearchContext.tsx` | Global state |
| **useEffect** | `useGeolocation.tsx`, `AppContext.tsx` | Side effects |
| **Custom Hooks** | `hooks/` directory | Reusable logic extraction |
| **Controlled Components** | `DatePicker.tsx`, `PaymentForm.tsx` | Form state lifting |
| **Props Lifting** | `BookingForm.tsx` | Shared state between siblings |
| **Immutable Updates** | All reducers and contexts | Predictable updates |

## Development Workflow

1. **Feature Development**: Create components in `/components`
2. **State Management**: Use custom hooks in `/hooks` for reusable logic
3. **Global State**: Add to context when multiple components need shared state
4. **Styling**: Use Tailwind classes with dark mode support (`dark:` prefix)
5. **Type Safety**: All components are fully typed with TypeScript

## Common Tasks

### Add a New Custom Hook
1. Create file in `src/hooks/useFeatureName.tsx`
2. Define interfaces for state
3. Implement hook with proper cleanup
4. Export hook function

### Add a New Page
1. Create folder in `src/app/new-feature/`
2. Add `page.tsx` with client component directive if needed
3. Import and use hooks/components
4. Add route to NavBar if needed

### Modify Filters
1. Update `SearchFilters` form inputs
2. Update `SearchContext` types if filter structure changes
3. Update filter logic in `SearchResults` useMemo

## Deployment

Deploy to Vercel with zero configuration:

```bash
npm install -g vercel
vercel
```

Or connect your Git repository to Vercel dashboard.

## Performance Optimization

- **Lazy Loading**: Next.js automatic code splitting
- **Memoization**: `useMemo` for expensive filter operations
- **Callback Memoization**: `useCallback` for event handlers
- **Image Optimization**: Next.js Image component
- **Dark Mode**: CSS classes (no JavaScript overhead)

## Future Enhancements

- [ ] Backend API integration
- [ ] Real payment processing (Stripe)
- [ ] User authentication
- [ ] Reviews and ratings system
- [ ] Booking history and confirmations
- [ ] Map view with geolocation filtering
- [ ] Advanced analytics

## License

MIT License - feel free to use this project as a learning resource.
