import type { Influencer } from "@/types/influencer";
import { http } from "../client";
import type { Category, Language } from "@/types/onboarding";



export const getInfluencers = async () => {
    return http.get<Influencer[]>("/api/influencers"); 
};

export const getLanguages = async () => {
    return http.get<Language[]>("/api/languages");
}

export const getCategories = async () => {
    return http.get<Category[]>("/api/brand-category");
}   