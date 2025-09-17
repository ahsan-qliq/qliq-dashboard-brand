import axiosInstance from "../axiosInstance";

export const getFollowersStats = async () => {
  const response = await axiosInstance.get(
    "/social/analytics/followers/68bad331bf5c4cf7e6f8e249",
    {
      baseURL: "http://localhost:8889/api",
    }
  );
  return response.data.data;
};
export const getInfluencerStats = async () => {
  const response = await axiosInstance.get(
    "/gig-assignments/brand-partners",
    {
      baseURL: "http://localhost:8004/api",
    }
  );
  return response.data;
};