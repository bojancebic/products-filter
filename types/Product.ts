export interface Product {
  title: string;
  description: string;
  price: number;
  image: {
    src: string;
    alt: string;
  };
  url: string;
  color: string;
  size: string;
  type: string;
}

export interface FilterGroup {
  groupCategory: string;
  filters: string[];
}

export interface Labels {
  headline: string;
  searchByKeyword: string;
  sortBy: string;
  price: string;
  asc: string;
  desc: string;
  showing: string;
  result: string;
  results: string;
  noResultsFound: string;
  groupCategoryTitles: { [key: string]: string };

  size: Record<string, string>;
  color: Record<string, string>;
  type: Record<string, string>;
}

export interface ProductsApiResponse {
  results: Product[];
  filters: FilterGroup[];
  labels: Labels
}

export type GroupCategory = "size" | "color" | "type"
