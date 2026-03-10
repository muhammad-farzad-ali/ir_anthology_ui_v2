# Knowledge Graph Explorer - Implementation Plan

## Project Overview

A vanilla JavaScript frontend for exploring a knowledge graph via SPARQL queries. Uses Tailwind CSS for styling, with a modular architecture designed for easy extension by beginner developers.

---

## Project Structure

```
vanilla_frontend_v1/
├── index.html              # Main HTML with Tailwind CDN
├── style.css               # Custom styles (minimal)
└── js/
    ├── app.js              # Main entry point, event bus
    ├── state.js            # State management & URL sync
    ├── queryBuilder.js     # SPARQL query construction
    ├── api.js              # API fetch service
    ├── tableView.js        # Table rendering
    ├── filterChips.js      # Filter chips UI
    ├── searchBar.js        # Search input
    ├── sortPanel.js        # Sort dropdown
    └── pagination.js       # Infinite scroll
```

---

## Architecture Pattern

```
┌─────────────────────────────────────────────────────┐
│                    index.html                        │
│   (SearchBar, SortPanel, FilterChips, TableView)   │
└─────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────┐
│                      app.js                          │
│   - Initializes modules                              │
│   - Listens for user actions                         │
│   - Coordinates data flow                            │
└─────────────────────────────────────────────────────┘
         │              │              │              │
    ┌────▼────┐   ┌────▼────┐   ┌────▼────┐   ┌────▼────┐
    │ state   │   │ search  │   │  sort   │   │filter   │
    │   .js   │   │  Bar    │   │Panel    │   │Chips    │
    └────┬────┘   └────┬────┘   └────┬────┘   └────┬────┘
         │              │              │              │
         └──────────────┴──────────────┴──────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────┐
│               queryBuilder.js                       │
│   - Builds SPARQL from state                        │
└─────────────────────┬───────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────┐
│                     api.js                           │
│   - Fetches from SPARQL endpoint                    │
└─────────────────────┬───────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────┐
│                 tableView.js                        │
│   - Renders data to HTML                            │
└─────────────────────────────────────────────────────┘
```

---

## Key Design Decisions

1. **ES6 Modules** - Use `<script type="module">` for clean separation
2. **Centralized State** - Single source of truth in `state.js`
3. **URL Sync** - All state changes reflect in URL for bookmarking
4. **Tailwind Only** - No custom CSS (use utility classes)
5. **Infinite Scroll** - IntersectionObserver for loading more data
6. **Click-to-Filter** - Click table cells to add filters

---

## Default Configuration

```javascript
{
  entity: "Author",           // Default entity type
  filters: [],               // Active filters array
  sort_by: "publication_count",
  order: "desc",
  page: 1,
  limit: 20
}
```

---

## SPARQL Endpoint

```
http://webislab33.medien.uni-weimar.de:7019/sparql/
```

---

## Implementation Phases

### Phase 1: Foundation & Architecture

| Ticket | Module | Tasks |
|--------|--------|-------|
| 1 | Setup | Create `index.html`, `style.css`, `/js` folder, Tailwind CDN, main layout (header, sidebar, filter chips, table) |
| 2 | state.js | Default state object, `getStateFromURL()`, `updateState()`, `syncToURL()` |

### Phase 2: Data Layer

| Ticket | Module | Tasks |
|--------|--------|-------|
| 3 | queryBuilder.js | `BASE_SPARQL_TEMPLATE` constant, `buildQuery(state)` - replaces `$ENTITY_TYPE`, `$FILTERS`, `$ORDER`, `$LIMIT`, `$OFFSET` |
| 4 | api.js | `fetchEntities(query)` - fetch with proper encoding and headers |

### Phase 3: UI Components & Interactivity

| Ticket | Module | Tasks |
|--------|--------|-------|
| 5 | tableView.js | `renderTable(data, entityType)`, `appendRows(data)` |
| 6 | filterChips.js | Click handlers on cells, `renderFilterChips(filters)`, remove filter on click |
| 7 | searchBar.js | Search input updates state |
| 7 | sortPanel.js | Dropdown updates state |
| 8 | pagination.js | IntersectionObserver on sentinel, `loadMore()` |

---

## Data Flow (Infinite Scroll)

```
User scrolls → IntersectionObserver fires
      ↓
state.page += 1
      ↓
queryBuilder.buildQuery(state)
      ↓
api.fetchEntities(query)
      ↓
tableView.appendRows(data)
```

---

## Extending the Project

### Adding a New Filter Type

1. Add filter type to `state.js` default state
2. Update `queryBuilder.js` - add to `$FILTERS` placeholder logic
3. Update `filterChips.js` - add new chip rendering

### Adding a New Column

1. Update `BASE_SPARQL_TEMPLATE` in `queryBuilder.js`
2. Update `tableView.js` - add column header and cell rendering

### Adding a New Entity Type

1. Add to entity dropdown in UI
2. Update `queryBuilder.js` - ensure `$ENTITY_TYPE` handles new type

---

## Notes for Developers

- All modules use ES6 `export`/`import`
- State is the single source of truth
- Always sync to URL after state changes
- Use Tailwind classes in HTML, avoid custom CSS
- Keep functions small and focused

---

## Implementation Status (Completed)

All 8 tickets have been fully implemented:

| Ticket | Description | Status |
|--------|-------------|--------|
| 1 | Project Setup & Tailwind Scaffolding | ✅ Complete |
| 2 | Core State & URL Syncing Mechanism | ✅ Complete |
| 3 | SPARQL Query Builder | ✅ Complete |
| 4 | API Fetch Service | ✅ Complete |
| 5 | Dynamic TableView | ✅ Complete |
| 6 | Interactive Filters & FilterChips | ✅ Complete |
| 7 | SearchBar & SortPanel | ✅ Complete |
| 8 | Pagination / Infinite Scroll | ✅ Complete |

### Key Implementation Details

- **SPARQL Endpoint**: `http://webislab33.medien.uni-weimar.de:7019/sparql/`
- **Default Entity**: Author
- **Pagination**: Infinite scroll using IntersectionObserver
- **Click-to-Filter**: Enabled on table cells
- **URL Sync**: All state changes sync to URL for bookmarking

### Project Files

```
vanilla_frontend_v1/
├── index.html              # Main HTML with Tailwind CDN, all UI containers
├── style.css               # Custom styles (clickable cells, filter chips, spinner)
├── PLAN.md                 # This plan document
└── js/
    ├── app.js              # Main entry point - initializes all modules, handles state changes
    ├── state.js            # State management & URL synchronization
    ├── queryBuilder.js     # SPARQL query builder with template and buildQuery()
    ├── api.js              # Fetch service hitting SPARQL endpoint
    ├── tableView.js        # Table rendering with dynamic columns
    ├── filterChips.js      # Filter chips UI and click-to-filter logic
    ├── searchBar.js        # Search input with debounce
    ├── sortPanel.js        # Entity selector and sort dropdowns
    └── pagination.js       # Infinite scroll with IntersectionObserver
```

### Next Steps

1. **Test the application** - Open `index.html` in a browser (requires a local server for ES6 modules, e.g., `npx serve` or VS Code Live Server)
2. **Debug any issues** - Check browser console for errors
3. **Verify features** - Test URL syncing, filtering, sorting, infinite scroll
4. **Extend as needed** - Add new entity types, columns, or filter types following the pattern in the code
