// SortPanel Module

const entitySelect = document.getElementById('entity-select');
const sortBySelect = document.getElementById('sort-by-select');
const sortOrderSelect = document.getElementById('sort-order-select');

let onStateChange = null;

function setStateChangeHandler(handler) {
  onStateChange = handler;
}

function initSortPanel(state) {
  entitySelect.value = state.entity;
  sortBySelect.value = state.sort_by;
  sortOrderSelect.value = state.order;

  entitySelect.addEventListener('change', (e) => {
    if (onStateChange) {
      onStateChange({ entity: e.target.value });
    }
  });

  sortBySelect.addEventListener('change', (e) => {
    if (onStateChange) {
      onStateChange({ sort_by: e.target.value });
    }
  });

  sortOrderSelect.addEventListener('change', (e) => {
    if (onStateChange) {
      onStateChange({ order: e.target.value });
    }
  });
}

function getEntityValue() {
  return entitySelect.value;
}

function getSortByValue() {
  return sortBySelect.value;
}

function getSortOrderValue() {
  return sortOrderSelect.value;
}

export { initSortPanel, setStateChangeHandler, getEntityValue, getSortByValue, getSortOrderValue };
