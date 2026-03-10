// State management and URL synchronization

const DEFAULT_STATE = {
  entity: 'Author',
  filters: [],
  sort_by: 'publication_count',
  order: 'desc',
  page: 1,
  limit: 20,
  search: ''
};

function getStateFromURL() {
  const params = new URLSearchParams(window.location.search);
  
  const state = { ...DEFAULT_STATE };

  if (params.has('entity')) {
    state.entity = params.get('entity');
  }
  
  if (params.has('sort_by')) {
    state.sort_by = params.get('sort_by');
  }
  
  if (params.has('order')) {
    state.order = params.get('order');
  }
  
  if (params.has('page')) {
    state.page = parseInt(params.get('page'), 10) || 1;
  }
  
  if (params.has('search')) {
    state.search = params.get('search');
  }

  // Parse filters from URL
  state.filters = [];
  const filterKeys = params.getAll('filter_type');
  const filterValues = params.getAll('filter_value');
  
  for (let i = 0; i < filterKeys.length; i++) {
    if (filterValues[i]) {
      state.filters.push({
        type: filterKeys[i],
        value: filterValues[i]
      });
    }
  }

  return state;
}

function syncToURL(state) {
  const params = new URLSearchParams();

  if (state.entity !== DEFAULT_STATE.entity) {
    params.set('entity', state.entity);
  }
  
  if (state.sort_by !== DEFAULT_STATE.sort_by) {
    params.set('sort_by', state.sort_by);
  }
  
  if (state.order !== DEFAULT_STATE.order) {
    params.set('order', state.order);
  }
  
  if (state.page !== DEFAULT_STATE.page) {
    params.set('page', state.page.toString());
  }
  
  if (state.search) {
    params.set('search', state.search);
  }

  // Add filters
  state.filters.forEach(filter => {
    params.append('filter_type', filter.type);
    params.append('filter_value', filter.value);
  });

  const newURL = params.toString() 
    ? `${window.location.pathname}?${params.toString()}` 
    : window.location.pathname;

  window.history.pushState({}, '', newURL);
}

function updateState(changes) {
  const currentState = getStateFromURL();
  const newState = { ...currentState, ...changes };
  
  // Reset page when filters, entity, or search changes
  if (changes.filters !== undefined || changes.entity !== undefined || changes.search !== undefined) {
    newState.page = 1;
  }
  
  syncToURL(newState);
  return newState;
}

// Export for use in other modules
export { DEFAULT_STATE, getStateFromURL, syncToURL, updateState };
