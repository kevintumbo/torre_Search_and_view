import type { TorreAdvancedSearch, TorreQueryParams } from "@/types/searchRequest";

export const getBioData = () => {
  return fetch("https://torre.ai/api/genome/bios/kevinmbuguatumbo/");
}

export function buildTorreUrl(params?: TorreQueryParams) {
  const url = new URL("https://search.torre.co/opportunities/_search");

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.append(key, String(value));
    }
  });

  return url.toString();
}

export const postSearchOpportunities = async (params?: TorreQueryParams, body?: TorreAdvancedSearch) => {
  const url = buildTorreUrl(params);
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`Error! status: ${response.status}`);
  }
  return response.json();
}
