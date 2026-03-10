// API Fetch Service

const SPARQL_ENDPOINT = "http://webislab33.medien.uni-weimar.de:7018/sparql/";

async function fetchEntities(sparqlQuery) {
  const url = `${SPARQL_ENDPOINT}?query=${encodeURIComponent(sparqlQuery)}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/sparql-results+json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching entities:", error);
    throw error;
  }
}

export { fetchEntities, SPARQL_ENDPOINT };
