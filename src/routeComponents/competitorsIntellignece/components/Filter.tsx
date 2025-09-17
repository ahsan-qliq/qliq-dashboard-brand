import { CustomRefreshButton } from "@/components/shared/CustomRefreshButton";
import { CustomSelect } from "@/components/shared/CustomStyle";
import { SearchT } from "@/components/shared/Search";

export const Filter = () => {
  return (
    <div className="flex flex-col items-center gap-4 md:flex-row  lg:flex-row">
      <SearchT />
      <div className="flex flex-col w-full gap-3 md:flex-row md:w-auto lg:flex-row">
        <CustomSelect
          placeholder="Offers"
          options={[
            { label: "Fixed Payment per Post", value: "fixed_payment" },
            { label: "Free Products / Gifting", value: "free_products" },
            {
              label: "Affiliate Commission (Per Sale)",
              value: "affiliate_commission",
            },
            { label: "Pay Per Click / Traffic", value: "pay_per_click" },
            { label: "Discount Codes for Followers", value: "discount_codes" },
            { label: "Revenue Share", value: "revenue_share" },
            { label: "Other", value: "other" },
          ]}
        />
        <CustomSelect
          placeholder="Select Brand"
          options={[
            { label: "Nike", value: "nike" },
            { label: "Adidas", value: "adidas" },
            { label: "Zara", value: "zara" },
            { label: "H&M", value: "hm" },
            { label: "Sephora", value: "sephora" },
            { label: "Apple", value: "apple" },
            { label: "Samsung", value: "samsung" },
            { label: "Coca-Cola", value: "coca_cola" },
            { label: "Pepsi", value: "pepsi" },
            { label: "Other", value: "other" },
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
        <CustomRefreshButton />
      </div>
    </div>
  );
};
