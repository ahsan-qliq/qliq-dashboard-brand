export interface MenuItem {
  label: string;
  path: string;
  icon: string;
}

export type Influencer = {
  id: string;
  name: string;
  avatarUrl?: string;
  followers: number;
  er: number;
  email: string;
  platforms: string[];
  skills: string[];
  location: string;
  growth: number;
};
export type InfluencerOutReachT = {
  id: string;
  name: string;
  offer: string;
  date: string;
  free: boolean;
  followers: number;
  avatar?: string;
  paymentStatus: string;
  influencerApprovalStatus: string;
};

export type BrandPaidT = {
  id: string;
  avatar?: string;
  updatedAt: string;
  gigId: {
    title: string;
    description: string;
    amount: number;
  };
  influencerId: {
    name: string;
  };
  paymentStatus: string;
  influencerApprovalStatus: string;
};

export type GigT = {
  id: string;
  date: string;
  gigType: string;
  type: string;
  description: string;
  deadline: string;
  price: number;
  status: "active" | "pending" | "completed" | "cancelled";
};

export type ProductOffer = {
  id: string;
  sku: string;
  productName: string;
  price: number;
  brand: string;
  offer: string;
  offerStart: string;
  offerEnd: string;
  overlap: boolean;
};

export type GigFormValues = {
  title: string;
  description: string;
  platform?: string;
  typeOfGig: string;
  customerDiscountPercentage?: number;
  influencerCommissionPercentage?: number;
  startDate: string;
  endDate: string;
  amount?: number;
  target: number;
  file?: string;
};
export interface FileDataT {
  file: File;
  name: string;
  type: string;
  size: number;
  lastModified: number;
}

export interface successfullFeesT {
  gigAssignmentId: string;
  gigId: string;
  influencerId: string;
  amount: number;
  productName: string;
  totalAmount: number;
  vat: number;
}

export type InfluencerValidationSearchT = {
  tab?: string;
  query?: string;
  page?: number;
  limit?: number;
};

export type InfluencerT = {
  _id: string;
  name: string;
  email: string;
  country: string;
  nationality: string;
  socialAccounts: string[];
};

export type InfluencerLoaderData = {
  influencers: Influencer[];
  total: number;
};

export type GigAssignmentT = {
  _id: string;
  gigId: {
    _id: string;
    title: string;
    description: string;
    amount: number;
  };
  brandId: string;
  influencerId: {
    _id: string;
    email: string;
    name: string;
  };
  influencerApprovalStatus: "Accepted" | "Pending" | "Rejected";
  paymentStatus: "Paid" | "Pending" | "Failed";
  taskProgress: string;
  createdAt: string;
  updatedAt: string;
};
