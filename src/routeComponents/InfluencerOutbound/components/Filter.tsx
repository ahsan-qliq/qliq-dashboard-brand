import { SearchT } from "@/components/shared/Search";
import { CustomRefreshButton } from "@/components/shared/CustomRefreshButton";
import { CustomSelect } from "@/components/shared/CustomStyle";

export const Filter = () => {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
      <SearchT />
      <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 w-full md:w-auto">
        <CustomSelect
          placeholder="Followers"
          options={[
            { label: "0 - 1K", value: "0-1k" },
            { label: "1K - 10K", value: "1k-10k" },
            { label: "10K - 50K", value: "10k-50k" },
            { label: "50K - 100K", value: "50k-100k" },
            { label: "100K - 500K", value: "100k-500k" },
            { label: "500K+", value: "500k+" },
          ]}
        />
        <CustomSelect
          placeholder="Date"
          options={[
            { label: "Today", value: "today" },
            { label: "Yesterday", value: "yesterday" },
            { label: "Last 7 Days", value: "last-7-days" },
            { label: "Last 30 Days", value: "last-30-days" },
            { label: "This Month", value: "this-month" },
            { label: "Last Month", value: "last-month" },
            { label: "Custom Range", value: "custom" },
          ]}
        />
        <CustomSelect
          placeholder="Engagement"
          options={[
            { label: "0% - 1%", value: "0-1" },
            { label: "1% - 3%", value: "1-3" },
            { label: "3% - 5%", value: "3-5" },
            { label: "5% - 10%", value: "5-10" },
            { label: "10%+", value: "10+" },
          ]}
        />
        <CustomSelect
          placeholder="Platform"
          options={[
            { label: "Instagram", value: "instagram" },
            { label: "TikTok", value: "tiktok" },
            { label: "YouTube", value: "youtube" },
            { label: "Twitter / X", value: "twitter" },
            { label: "Facebook", value: "facebook" },
            { label: "LinkedIn", value: "linkedin" },
          ]}
        />
        <CustomSelect
          placeholder="Incentive"
          options={[
            { label: "Paid", value: "paid" },
            { label: "Gifted Products", value: "gifted" },
            { label: "Affiliate / Commission", value: "affiliate" },
            { label: "Discount Code", value: "discount" },
            { label: "Shoutout / Collab Exchange", value: "exchange" },
          ]}
        />
        <CustomSelect
          placeholder="Rating"
          options={[
            { label: "⭐", value: "1" },
            { label: "⭐⭐", value: "2" },
            { label: "⭐⭐⭐", value: "3" },
            { label: "⭐⭐⭐⭐", value: "4" },
            { label: "⭐⭐⭐⭐⭐", value: "5" },
          ]}
        />
        <CustomRefreshButton />
      </div>
      
    </div>
  );
};
