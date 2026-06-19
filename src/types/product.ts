export interface ProductSpecs {
  Brand: string;
  Price: string;
  "Screen Size": string;
  Memory: string;
  Storage: string;
  Camera: string;
  Battery: string;
  "Operating System": string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: string;
  image: string;
  shortSpecs: string;
  specs: ProductSpecs;
}
