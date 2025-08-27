# CSS Architecture Guidelines

## Structure

- **Base**: Core styles (reset, variables, typography)
- **Components**: Reusable component styles
- **Layouts**: Layout and positioning styles
- **Utilities**: Helper classes for common styling needs

## Class Naming Convention

We follow a simplified BEM-like naming convention:

- `.component-name`: Main components
- `.component-name__element`: Child elements
- `.component-name--variant`: Component variants

## Layout Classes

- Use `.page-view` for standard page containers
- Use `.data-breakdown` for data section containers
- Use `.data-highlights` for highlight sections
- Use `.filters-container` for filter sections

## Utility Classes

Utility classes follow the pattern:
- `.text-[variant]` - Text styles
- `.bg-[variant]` - Background colors
- `.[p|m][t|r|b|l]-[size]` - Spacing (padding/margin)

## Media Queries

Media queries are defined at the component level when needed.
Standard breakpoints:
- Mobile: 0-767px
- Tablet: 768px-1023px
- Desktop: 1024px+