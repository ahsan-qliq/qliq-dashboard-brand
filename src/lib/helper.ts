import type { GigT, Influencer, InfluencerOutReachT } from "./types";
import { UserPlus, Eye, Wallet } from "lucide-react";

export const menus = [
  {
    label: "Influencer",
    path: "/influencer-discovery",
    icon: "",
  },
  // {
  //   label: "New",
  //   path: "/new-influencer",
  //   icon: "",
  // },
  {
    label: "Subscribers",
    path: "/my-subscribers",
    icon: "",
  },
  // {
  //   label: "Outreach",
  //   path: "/influencer-outbound",
  //   icon: "",
  // },
  {
    label: "Gigs",
    path: "/gigs-management",
    icon: "",
  },
  {
    label: "Payments",
    path: "/payments",
    icon: "",
  },
  // {
  //   label: "Intelligence",
  //   path: "/competitors-intelligence",
  //   icon: "",
  // },
];

export const StatsCard = [
  {
    label: "Most Commented Accounts in Travel",
    color: "#CB596529",
    textColor: "#CB5965",
  },
  {
    label: "Most Followed Influencers with Good Quality of Audience",
    color: "#009DE029",
    textColor: "#009DE0",
  },
  {
    label: "Fastest Growing Influencers Under 100K Followers",
    color: "#C6800029",
    textColor: "#C68000",
  },
  {
    label: "Best Quality Accounts from Dubai",
    color: "#1FC70A29",
    textColor: "#1FC70A",
  },
];

export const demo: Influencer[] = Array.from({ length: 28 }).map((_, i) => ({
  id: `inf-${i + 1}`,
  name: "Ariel Artist",
  followers: 7000,
  er: 0.11,
  email: "loremlipsum@gmail.com",
  platforms: ["Instagram", "TikTok"],
  skills: ["Dance", "Singing"],
  location: "Dubai",
  growth: 102,
}));

export const subscribersStats = [
  {
    title: "Influencer",
    currentCount: 50,
    potentialcount: 25,
    labelcurrent: "Current Influencer",
    labelPotential: "Potential Influencer",
    icon: UserPlus,
    btnLabel: "View Partners",
  },
  {
    title: "Followers",
    currentCount: 5000,
    potentialcount: 500,
    labelcurrent: "Current Followers",
    labelPotential: "Followers Request",
    icon: Eye,
    btnLabel: "View Analytics",
  },
  {
    title: "My Wallet",
    currentCount: 5000,
    labelcurrent: "Expires in 29 Days",
    icon: Wallet,
    btnLabel: "Manage Wallet",
  },
];

export const rows: Influencer[] = Array.from({ length: 28 }).map((_, i) => ({
  id: `inf_${i + 1}`,
  name: "Ariel Artist",
  avatar: "https://i.pravatar.cc/64?img=1",
  followers: 7000,
  er: 0.0011, // 0.11%
  email: "loremlipsum@gmail.com",
  platforms: ["Instagram", "TikTok"],
  skills: ["Dance", "Singing"],
  location: "Dubai",
  growth: 1.02, // "102%"
}));

export const data: InfluencerOutReachT[] = [];

export const gigsData: GigT[] = [
  {
    id: "1",
    date: "2025-08-10",
    gigType: "Influencer Marketing",
    type: "Paid Collaboration",
    description:
      "Promote our new skincare product on Instagram stories and posts.",
    deadline: "2025-08-25",
    price: 500,
    status: "active",
  },
  {
    id: "2",
    date: "2025-08-05",
    gigType: "Content Creation",
    type: "Video Ad",
    description: "Create a 60-second promotional video for our fitness app.",
    deadline: "2025-08-20",
    price: 1200,
    status: "pending",
  },
  {
    id: "3",
    date: "2025-07-30",
    gigType: "Blog Writing",
    type: "Sponsored Post",
    description: "Write a blog post reviewing our travel gear.",
    deadline: "2025-08-18",
    price: 300,
    status: "completed",
  },
  {
    id: "4",
    date: "2025-08-01",
    gigType: "Affiliate",
    type: "Commission-Based",
    description:
      "Earn commission for every sale generated through your referral link.",
    deadline: "2025-12-31",
    price: 0,
    status: "active",
  },
  {
    id: "5",
    date: "2025-07-25",
    gigType: "Brand Collaboration",
    type: "Gifted Products",
    description: "Unbox and review our latest fashion accessories.",
    deadline: "2025-08-15",
    price: 0,
    status: "cancelled",
  },
];

export const productOfferData = [
  {
    id: "01",
    sku: "SKU-001",
    productName: "Nike Air Zoom Pegasus",
    price: 120.0,
    brand: "Nike",
    offer: "20% Off",
    offerStart: "2025-08-01",
    offerEnd: "2025-08-15",
    overlap: false,
  },
  {
    id: "02",
    sku: "SKU-002",
    productName: "Adidas Ultraboost 22",
    price: 180.0,
    brand: "Adidas",
    offer: "Buy 1 Get 1 Free",
    offerStart: "2025-08-10",
    offerEnd: "2025-08-20",
    overlap: true,
  },
  {
    id: "03",
    sku: "SKU-003",
    productName: "Apple AirPods Pro",
    price: 249.99,
    brand: "Apple",
    offer: "Free Case with Purchase",
    offerStart: "2025-08-05",
    offerEnd: "2025-08-25",
    overlap: false,
  },
  {
    id: "04",
    sku: "SKU-004",
    productName: "Zara Summer Dress",
    price: 59.99,
    brand: "Zara",
    offer: "15% Off",
    offerStart: "2025-08-12",
    offerEnd: "2025-08-18",
    overlap: true,
  },
  {
    id: "05",
    sku: "SKU-005",
    productName: "Samsung Galaxy S24",
    price: 999.0,
    brand: "Samsung",
    offer: "Free Buds + 10% Off",
    offerStart: "2025-08-01",
    offerEnd: "2025-08-30",
    overlap: false,
  },
];

export const gigTypesByPlatform: Record<
  string,
  { label: string; value: string }[]
> = {
  youtube: [
    { label: "Like & Watch", value: "Like & Watch" },
    { label: "Comment & Watch", value: "Comment & Watch" },
  ],
  facebook: [
    { label: "Like & Watch", value: "Like & Watch" },
    { label: "Comment & Watch", value: "Comment & Watch" },
  ],
  instagram: [
    { label: "Follow", value: "Follow" },
    { label: "Like & Comment", value: "Like & Comment" },
  ],
  tiktok: [
    { label: "Follow", value: "Follow" },
    { label: "Like & Comment", value: "Like & Comment" },
    { label: "Share & Watch", value: "Share & Watch" },
  ],
  twitter: [
    { label: "Follow", value: "Follow" },
    { label: "Like & Comment", value: "Like & Comment" },
    { label: "Retweet & Watch", value: "Retweet & Watch" },
  ],
  linkedin: [
    { label: "Follow", value: "Follow" },
    { label: "Like & Comment", value: "Like & Comment" },
    { label: "Share & Watch", value: "Share & Watch" },
  ],
  default: [
    { label: "Purchase", value: "Purchase" },
    { label: "Like & Watch", value: "Like & Watch" },
    { label: "Comment & Watch", value: "Comment & Watch" },
  ],
};

export const colors = [
  "bg-red-500",
  "bg-green-500",
  "bg-blue-500",
  "bg-purple-500",
  "bg-yellow-500",
  "bg-pink-500",
  "bg-teal-500",
];
