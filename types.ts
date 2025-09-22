
export interface UserInput {
  occasion: string;
  age: string;
  gender: string;
  interests: string;
  budget: string;
}

export interface Store {
  name: string;
  url: string;
}

export interface GiftSuggestion {
  name: string;
  description: string;
  priceRange: string;
  stores: Store[];
}