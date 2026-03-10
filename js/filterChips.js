// Filter Chips Module

const filterChipsContainer = document.getElementById('filter-chips');

let onFilterChange = null;

function setFilterChangeHandler(handler) {
  onFilterChange = handler;
}

function renderFilterChips(filters) {
  filterChipsContainer.innerHTML = '';

  if (!filters || filters.length === 0) {
    return;
  }

  filters.forEach((filter, index) => {
    const chip = document.createElement('div');
    chip.className = 'filter-chip';

    const label = document.createElement('span');
    label.textContent = `${filter.type}: ${filter.value}`;

    const removeBtn = document.createElement('span');
    removeBtn.className = 'filter-chip-remove';
    removeBtn.textContent = '×';
    removeBtn.dataset.index = index;

    removeBtn.addEventListener('click', () => {
      if (onFilterChange) {
        const newFilters = filters.filter((_, i) => i !== index);
        onFilterChange(newFilters);
      }
    });

    chip.appendChild(label);
    chip.appendChild(removeBtn);
    filterChipsContainer.appendChild(chip);
  });
}

function addFilterFromCell(filterType, filterValue) {
  if (onFilterChange && filterType && filterValue) {
    const currentState = getStateFromURL();
    const newFilter = { type: filterType, value: filterValue };
    
    // Check if filter already exists
    const exists = currentState.filters.some(
      f => f.type === filterType && f.value === filterValue
    );
    
    if (!exists) {
      const newFilters = [...currentState.filters, newFilter];
      onFilterChange(newFilters);
    }
  }
}

function getStateFromURL() {
  const params = new URLSearchParams(window.location.search);
  const filters = [];
  
  const filterKeys = params.getAll('filter_type');
  const filterValues = params.getAll('filter_value');
  
  for (let i = 0; i < filterKeys.length; i++) {
    if (filterValues[i]) {
      filters.push({
        type: filterKeys[i],
        value: filterValues[i]
      });
    }
  }
  
  return { filters };
}

export { renderFilterChips, setFilterChangeHandler, addFilterFromCell };
