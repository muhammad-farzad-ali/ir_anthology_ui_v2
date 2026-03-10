// SearchBar Module

const searchInput = document.getElementById('search-input');

let onSearchChange = null;
let debounceTimer = null;

function setSearchChangeHandler(handler) {
  onSearchChange = handler;
}

function initSearchBar(initialValue = '') {
  searchInput.value = initialValue;

  searchInput.addEventListener('input', (e) => {
    const value = e.target.value;

    // Debounce the search
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      if (onSearchChange) {
        onSearchChange(value);
      }
    }, 300);
  });
}

function getSearchValue() {
  return searchInput.value;
}

export { initSearchBar, setSearchChangeHandler, getSearchValue };
