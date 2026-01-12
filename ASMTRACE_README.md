# ASMTRACE Terminal Loader - Angular 16

Production-ready terminal loader built with Angular 16, standalone components, and Tailwind CSS.

## Architecture

### Components Structure
```
src/app/
├── components/
│   ├── terminal-loader/       # Main container component
│   ├── terminal-header/        # Terminal window header with clock
│   ├── terminal-body/          # Scrollable output area
│   ├── terminal-input/         # Command input with history
│   ├── owl-banner/             # ASCII owl signature
│   └── feed/                   # Placeholder feed route
├── services/
│   ├── terminal.service.ts     # Terminal logic & commands
│   └── clock.service.ts        # Real-time clock
└── models/
    └── terminal.models.ts      # TypeScript interfaces
```

### Key Features Implemented

✅ **Boot Animation**: Progressive line streaming with typed delays
✅ **Command System**: Help, readme, cv, projects, wallet, enter, etc.
✅ **Command History**: Arrow up/down navigation
✅ **Owl Signature**: ASCII art in styled container
✅ **Responsive**: Mobile-first with safe area insets
✅ **Accessible**: ARIA labels, keyboard navigation, focus management
✅ **Type-Safe**: Strong typing throughout
✅ **OnPush**: Optimized change detection
✅ **Clean Architecture**: Service-based logic, dumb components
✅ **No Memory Leaks**: Proper cleanup in OnDestroy

### Design Patterns

- **Signals**: Modern reactive state management
- **Standalone Components**: No NgModules
- **Service Layer**: Business logic separated from UI
- **Smart/Dumb Components**: Container vs presentational
- **Dependency Injection**: Services provided in root
- **Effect API**: Side effects handled cleanly

### Styling Approach

- **Tailwind CSS**: Utility-first with custom terminal theme
- **Custom Classes**: Pills, chips, dots defined in index.html
- **Responsive**: Mobile breakpoints, safe areas for iOS
- **Glassmorphism**: Backdrop blur effects
- **Dark Theme**: Terminal-inspired color palette

## Development

```bash
# Start dev server
ng serve

# Build for production
ng build --configuration production

# Run tests (when you add them)
ng test
```
