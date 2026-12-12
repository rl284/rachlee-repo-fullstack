const BASE_URL = "https://rickandmortyapi.com/api";

export async function getFirst100Characters() {
  const [page1, page2, page3, page4, page5] = await Promise.all([
    fetch(`${BASE_URL}/character?page=1`).then((r) => r.json()),
    fetch(`${BASE_URL}/character?page=2`).then((r) => r.json()),
    fetch(`${BASE_URL}/character?page=3`).then((r) => r.json()),
    fetch(`${BASE_URL}/character?page=4`).then((r) => r.json()),
    fetch(`${BASE_URL}/character?page=5`).then((r) => r.json()),
  ]);

  return [
    ...page1.results,
    ...page2.results,
    ...page3.results,
    ...page4.results,
    ...page5.results,
  ].slice(0, 100);
}

export async function getLocations() {
  let page = 1;
  let allLocations = [];
  let hasNext = true;

  while (hasNext) {
    const response = await fetch(`${BASE_URL}/location?page=${page}`);
    const data = await response.json();

    allLocations.push(...data.results);

    hasNext = !!data.info.next;
    page++;
  }

  return allLocations;
}
