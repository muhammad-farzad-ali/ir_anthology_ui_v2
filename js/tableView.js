// Table View Module

const tableHead = document.getElementById('table-head');
const tableBody = document.getElementById('table-body');
const noResults = document.getElementById('no-results');

function getColumnsForEntity(entityType) {
  const columnMap = {
    'Author': [
      { key: 'entity_label', label: 'Author', clickable: true, filterType: 'author' },
      { key: 'publication_count', label: 'Publications', clickable: true, filterType: 'publication' },
      { key: 'venue_count', label: 'Venues', clickable: true, filterType: 'venue' },
      { key: 'year_count', label: 'Years', clickable: true, filterType: 'year' }
    ],
    'Publication': [
      { key: 'entity_label', label: 'Publication', clickable: true, filterType: 'publication' },
      { key: 'author_count', label: 'Authors', clickable: true, filterType: 'author' },
      { key: 'venue_count', label: 'Venues', clickable: true, filterType: 'venue' },
      { key: 'year_count', label: 'Years', clickable: true, filterType: 'year' }
    ],
    'Venue': [
      { key: 'entity_label', label: 'Venue', clickable: true, filterType: 'venue' },
      { key: 'publication_count', label: 'Publications', clickable: true, filterType: 'publication' },
      { key: 'author_count', label: 'Authors', clickable: true, filterType: 'author' },
      { key: 'year_count', label: 'Years', clickable: true, filterType: 'year' }
    ],
    'Year': [
      { key: 'entity_label', label: 'Year', clickable: true, filterType: 'year' },
      { key: 'publication_count', label: 'Publications', clickable: true, filterType: 'publication' },
      { key: 'venue_count', label: 'Venues', clickable: true, filterType: 'venue' },
      { key: 'author_count', label: 'Authors', clickable: true, filterType: 'author' }
    ],
    '2020s': [
      { key: 'entity_label', label: '2020s', clickable: true, filterType: '2020s' },
      { key: 'publication_count', label: 'Publications', clickable: true, filterType: 'publication' }
    ],
    '2010s': [
      { key: 'entity_label', label: '2010s', clickable: true, filterType: '2010s' },
      { key: 'publication_count', label: 'Publications', clickable: true, filterType: 'publication' }
    ],
    '2000s': [
      { key: 'entity_label', label: '2000s', clickable: true, filterType: '2000s' },
      { key: 'publication_count', label: 'Publications', clickable: true, filterType: 'publication' }
    ],
    'Pre2000s': [
      { key: 'entity_label', label: 'Pre2000s', clickable: true, filterType: 'Pre2000s' },
      { key: 'publication_count', label: 'Publications', clickable: true, filterType: 'publication' }
    ]
  };

  return columnMap[entityType] || columnMap['Author'];
}

function renderTableHead(entityType) {
  const columns = getColumnsForEntity(entityType);
  
  const headerRow = document.createElement('tr');
  
  columns.forEach(col => {
    const th = document.createElement('th');
    th.className = 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider';
    th.textContent = col.label;
    headerRow.appendChild(th);
  });

  // Add count columns
  const countTh = document.createElement('th');
  countTh.className = 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider';
  countTh.textContent = 'Counts';
  headerRow.appendChild(countTh);

  tableHead.innerHTML = '';
  tableHead.appendChild(headerRow);
}

function renderTableRow(rowData, columns) {
  const tr = document.createElement('tr');
  tr.className = 'hover:bg-gray-50';

  columns.forEach(col => {
    const td = document.createElement('td');
    td.className = 'px-6 py-4 whitespace-nowrap text-sm text-gray-900';
    
    const value = rowData[col.key]?.value || '-';
    td.textContent = value;

    if (col.clickable && value !== '-') {
      td.classList.add('clickable-cell');
      td.dataset.filterType = col.filterType;
      td.dataset.filterValue = value;
    }

    tr.appendChild(td);
  });

  // Add counts cell
  const countsTd = document.createElement('td');
  countsTd.className = 'px-6 py-4 whitespace-nowrap text-sm text-gray-500';
  
  const counts = [];
  if (rowData.publication_count?.value) counts.push(`${rowData.publication_count.value} P`);
  if (rowData.venue_count?.value) counts.push(`${rowData.venue_count.value} V`);
  if (rowData.author_count?.value) counts.push(`${rowData.author_count.value} A`);
  
  countsTd.textContent = counts.join(', ') || '-';
  tr.appendChild(countsTd);

  return tr;
}

function renderTable(data, entityType, append = false) {
  const bindings = data?.results?.bindings || [];
  
  if (!append) {
    tableBody.innerHTML = '';
    renderTableHead(entityType);
  }

  if (bindings.length === 0 && !append) {
    noResults.classList.remove('hidden');
    return;
  }

  noResults.classList.add('hidden');

  const columns = getColumnsForEntity(entityType);
  
  bindings.forEach(rowData => {
    const row = renderTableRow(rowData, columns);
    tableBody.appendChild(row);
  });
}

function clearTable() {
  tableBody.innerHTML = '';
  noResults.classList.add('hidden');
}

export { renderTable, clearTable, getColumnsForEntity };
