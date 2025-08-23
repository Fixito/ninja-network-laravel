export interface Ninja {
  id: string;
  name: string;
  skill: number;
  bio?: string;
  dojo?: {
    id: string;
    name: string;
    location?: string;
    description?: string;
  };
}

export interface PaginatedNinjas {
  data: Ninja[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
  next_page_url?: string;
  prev_page_url?: string;
  links: {
    url?: string;
    label: string;
    active: boolean;
  }[];
}
