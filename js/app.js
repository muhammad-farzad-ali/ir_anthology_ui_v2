// Main Application Entry Point

import { getStateFromURL, updateState } from './state.js';
import { buildQuery } from './queryBuilder.js';
import { fetchEntities } from './api.js';
import { renderTable, clearTable } from './tableView.js';
import { renderFilterChips, setFilterChangeHandler, addFilterFromCell } from './filterChips.js';
import { initSearchBar, setSearchChangeHandler } from './searchBar.js';
import { initSortPanel, setStateChangeHandler } from './sortPanel.js';
import { initPagination, setLoadMoreHandler, disconnectObserver, reconnectObserver } from './pagination.js';

const loadingIndicator = document.getElementById('loading-indicator');
const tableBody = document.getElementById('table-body');

let currentState = null;
let isFirstLoad = true;

async function loadData(append = false) {
  if (!append) {
    showLoading(true);
    disconnectObserver();
  }

  try {
    const query = buildQuery(currentState);
    console.log('SPARQL Query:', query);

    const data = await fetchEntities(query);
    console.log('API Response:', data);

    renderTable(data, currentState.entity, append);
    renderFilterChips(currentState.filters);
    
    if (append) {
      reconnectObserver();
    }
  } catch (error) {
    console.error('Error loading data:', error);
    if (!append) {
      clearTable();
    }
  } finally {
    if (!append) {
      showLoading(false);
    }
  }
}

function showLoading(show) {
  if (show) {
    loadingIndicator.classList.remove('hidden');
  } else {
    loadingIndicator.classList.add('hidden');
  }
}

function handleStateChange(changes) {
  currentState = updateState(changes);
  loadData(false);
}

function handleFilterChange(newFilters) {
  handleStateChange({ filters: newFilters });
}

function handleSearchChange(value) {
  handleStateChange({ search: value });
}

function handleLoadMore() {
  const newPage = currentState.page + 1;
  currentState = updateState({ page: newPage });
  return loadData(true);
}

function setupTableClickHandlers() {
  tableBody.addEventListener('click', (e) => {
    const cell = e.target.closest('.clickable-cell');
    if (cell) {
      const filterType = cell.dataset.filterType;
      const filterValue = cell.dataset.filterValue;
      if (filterType && filterValue) {
        addFilterFromCell(filterType, filterValue);
      }
    }
  });
}

async function init() {
  currentState = getStateFromURL();

  initSortPanel(currentState);
  initSearchBar(currentState.search);
  initPagination();

  setStateChangeHandler(handleStateChange);
  setFilterChangeHandler(handleFilterChange);
  setSearchChangeHandler(handleSearchChange);
  setLoadMoreHandler(handleLoadMore);

  setupTableClickHandlers();

  await loadData(false);

  isFirstLoad = false;
}

init();
