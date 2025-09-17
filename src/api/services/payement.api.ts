import axiosInstance from "../axiosInstance";

export const getAllPaidGigs = async () => {
  const response = await axiosInstance.get(`/gig-assignments/gigs`);
  return response.data.paymentHistory;
};
