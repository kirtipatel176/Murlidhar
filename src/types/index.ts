export type CategorySlug =
  | "plywood"
  | "laminates"
  | "mdf"
  | "hdhmr"
  | "hardware"
  | "hinges"
  | "handles"
  | "screws"
  | "fasteners"
  | "adhesives"
  | "tools"
  | "plumbing";

export interface Category {
  id: string;
  name: string;
  slug: CategorySlug;
  tagline: string;
  description: string;
  image: string;
  showcaseOrder: number;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  brandName?: string;
  specifications: ProductSpecification[];
  applications: string[];
  isFeatured: boolean;
  isRepresentativeSample?: boolean;
}

export type BrandTopic =
  | "plywood-boards"
  | "laminates"
  | "hardware"
  | "adhesives";

export interface Brand {
  id: string;
  name: string;
  monogram: string;
  topic: BrandTopic;
  topicLabel: string;
  tagline: string;
  categories: string[];
  description: string;
  collections: string[];
  applications: string[];
  productCategorySlug: CategorySlug;
  isRepresentativeNote?: boolean;
}
