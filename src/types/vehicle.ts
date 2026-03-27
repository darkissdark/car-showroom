export type ProductReview = {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail?: string;
};

export type VehicleDimensions = {
  width: number;
  height: number;
  depth: number;
};

export type VehicleProduct = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: VehicleDimensions;
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  returnPolicy?: string;
  reviews: ProductReview[];
  images: string[];
  thumbnail: string;
};

export type CategoryProductsResponse = {
  products: VehicleProduct[];
  total: number;
  skip: number;
  limit: number;
};
