// SPARQL Query Builder

const BASE_SPARQL_TEMPLATE = `
PREFIX ex: <https://ir.webis.de/kg/>

SELECT ?entity_label ?entity_URI
  (COUNT(DISTINCT ?publication_label) AS ?publication_count)
  (COUNT(DISTINCT ?venue_label)       AS ?venue_count)
  (COUNT(DISTINCT ?author_label)      AS ?author_count)
  (COUNT(DISTINCT ?year_label)        AS ?year_count)
  (COUNT(DISTINCT ?2020s_label)       AS ?2020s_count)
  (COUNT(DISTINCT ?2010s_label)       AS ?2010s_count)
  (COUNT(DISTINCT ?2000s_label)       AS ?2000s_count)
  (COUNT(DISTINCT ?Pre2000s_label)    AS ?Pre2000s_count)
  (GROUP_CONCAT(DISTINCT ?publication_label; separator=", ") AS ?publications)
  (GROUP_CONCAT(DISTINCT ?venue_label; separator=", ") AS ?venues)
  (GROUP_CONCAT(DISTINCT ?author_label; separator=", ") AS ?authors)
  (GROUP_CONCAT(DISTINCT ?year_label; separator=", ") AS ?years)
WHERE {

  VALUES ?entityType { "$ENTITY_TYPE" }

  ?publication_URI ex:type  "Publication" ;
                   ex:label ?publication_label ;
                   ex:isConnectedTo ?year_URI .

  OPTIONAL {
    ?publication_URI ex:isConnectedTo ?venue_URI .
    ?venue_URI ex:type "Venue" ;
               ex:label ?venue_label .
  }

  OPTIONAL {
    ?publication_URI ex:isConnectedTo ?author_URI .
    ?author_URI ex:type "Author" ;
                ex:label ?author_label .
  }

  OPTIONAL {
    ?year_URI ex:type "Year" ;
              ex:label ?year_label .
  }

  OPTIONAL {
    ?2020s_URI ex:type "2020s" ;
               ex:label ?2020s_label .
    ?publication_URI ex:isConnectedTo ?2020s_URI .
  }

  OPTIONAL {
    ?2010s_URI ex:type "2010s" ;
               ex:label ?2010s_label .
    ?publication_URI ex:isConnectedTo ?2010s_URI .
  }

  OPTIONAL {
    ?2000s_URI ex:type "2000s" ;
               ex:label ?2000s_label .
    ?publication_URI ex:isConnectedTo ?2000s_URI .
  }

  OPTIONAL {
    ?Pre2000s_URI ex:type "Pre2000s" ;
                  ex:label ?Pre2000s_label .
    ?publication_URI ex:isConnectedTo ?Pre2000s_URI .
  }

  $FILTERS

  BIND(
    IF(?entityType = "Publication", ?publication_URI,
    IF(?entityType = "Venue",       ?venue_URI,
    IF(?entityType = "Year",        ?year_URI,
    IF(?entityType = "2020s",       ?2020s_URI,
    IF(?entityType = "2010s",       ?2010s_URI,
    IF(?entityType = "2000s",       ?2000s_URI,
    IF(?entityType = "Pre2000s",    ?Pre2000s_URI,
                                    ?author_URI)))))))
  AS ?entity_URI)

  BIND(
    IF(?entityType = "Publication", ?publication_label,
    IF(?entityType = "Venue",       ?venue_label,
    IF(?entityType = "Year",        ?year_label,
    IF(?entityType = "2020s",       ?2020s_label,
    IF(?entityType = "2010s",       ?2010s_label,
    IF(?entityType = "2000s",       ?2000s_label,
    IF(?entityType = "Pre2000s",    ?Pre2000s_label,
                                    ?author_label)))))))
  AS ?entity_label)

}
GROUP BY ?entity_label ?entity_URI
$ORDER
LIMIT $LIMIT
OFFSET $OFFSET
`;

function buildFiltersString(filters) {
  if (!filters || filters.length === 0) {
    return '';
  }

  const filterParts = filters.map(filter => {
    // Map filter types to SPARQL variables
    const variableMap = {
      'author': '?author_label',
      'venue': '?venue_label',
      'publication': '?publication_label',
      'year': '?year_label',
      '2020s': '?2020s_label',
      '2010s': '?2010s_label',
      '2000s': '?2000s_label',
      'Pre2000s': '?Pre2000s_label'
    };

    const variable = variableMap[filter.type] || '?entity_label';
    
    // Escape special characters for SPARQL
    const escapedValue = filter.value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    
    return `FILTER(${variable} = "${escapedValue}")`;
  });

  return '\n  ' + filterParts.join(' .\n  ');
}

function buildOrderString(sortBy, order) {
  if (!sortBy) {
    return '';
  }

  const direction = order === 'asc' ? 'ASC' : 'DESC';
  const sortVariable = `?${sortBy}`;

  return `\nORDER BY ${direction}(${sortVariable})\n`;
}

function buildQuery(state) {
  let query = BASE_SPARQL_TEMPLATE;

  // Replace entity type
  query = query.replace('$ENTITY_TYPE', state.entity);

  // Replace filters
  const filtersStr = buildFiltersString(state.filters);
  query = query.replace('$FILTERS', filtersStr);

  // Replace order
  const orderStr = buildOrderString(state.sort_by, state.order);
  query = query.replace('$ORDER', orderStr);

  // Calculate and replace limit/offset
  const limit = state.limit || 20;
  const offset = ((state.page || 1) - 1) * limit;
  
  query = query.replace('$LIMIT', limit.toString());
  query = query.replace('$OFFSET', offset.toString());

  return query.trim();
}

export { buildQuery, BASE_SPARQL_TEMPLATE };
