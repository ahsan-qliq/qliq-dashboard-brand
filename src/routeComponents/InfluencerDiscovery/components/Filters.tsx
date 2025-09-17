// route-components
import { SearchT } from "@/components/shared/Search";
// import { CustomSelect } from "@/components/shared/CustomStyle";
import { useNavigate, useSearch } from "@tanstack/react-router";

export const Filters = () => {
  const navigate = useNavigate();
  const search = useSearch({ from: "/_protected/influencer-discovery" });
  const handleSearch = (value: string) => {
    if (value === (search.query as string)) return;
    navigate({
      to: "/influencer-discovery",
      search: {
        ...search,
        query: value,
        page: 1,
      },
    });
  };
  return (
    <section>
      <div className=" grid grid-cols-2 md:flex md:flex-row md:flex-wrap gap-3 md:justify-end">
        {/* <Button className="bg-white w-full rounded-full border border-primary text-black md:w-fit">
          ALl
        </Button> */}

        {/* <Select>
          <SelectTrigger className="rounded-full border border-primary w-full md:w-fit">
            <SelectValue placeholder="Influencer Size" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border border-primary w-full">
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select> */}
        {/* <Select>
          <SelectTrigger className="rounded-full border border-primary w-full md:w-fit">
            <SelectValue placeholder="Audience Age" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border border-primary w-fit">
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select> */}
        {/* <Select>
          <SelectTrigger className="rounded-full border border-primary w-full md:w-fit">
            <SelectValue placeholder="Audience Gender" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border border-primary w-full">
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select> */}
        {/* <Select>
          <SelectTrigger className="rounded-full border border-primary w-full md:w-fit">
            <SelectValue placeholder="Country" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border border-primary w-fit">
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select> */}
        {/* <Select>
          <SelectTrigger className="rounded-full border border-primary w-full md:w-fit">
            <SelectValue placeholder="Exclude List" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border border-primary w-full">
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select> */}
        {/* <Select>
          <SelectTrigger className="rounded-full border border-primary w-full md:w-fit">
            <SelectValue placeholder="Platform" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border border-primary w-fit">
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select> */}
        {/* <Button className="bg-white rounded-full border border-primary text-black w-full md:w-fit">
          5k Results
        </Button> */}
        {/* <div className="flex justify-end">
          <Button className="h-9 w-9 rounded-full">
            <RotateCcw color="white" />
          </Button>
        </div> */}
      </div>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
        <SearchT onChange={handleSearch} value={search.query as string} />

        <div className="grid grid-cols-1 sm:flex sm:flex-row gap-3 w-full md:w-auto">
          {/* <Select>
            <SelectTrigger className="rounded-full border border-primary w-full">
              <SelectValue placeholder="Products" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border border-primary w-full">
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
              <SelectItem value="system">System</SelectItem>
            </SelectContent>
          </Select> */}
          {/* <CustomSelect
            placeholder="Influencer Location"
            options={[
              { label: "United States", value: "us" },
              { label: "United Kingdom", value: "uk" },
              { label: "Canada", value: "ca" },
              { label: "Australia", value: "au" },
              { label: "United Arab Emirates", value: "uae" },
              { label: "Saudi Arabia", value: "sa" },
              { label: "India", value: "in" },
              { label: "Germany", value: "de" },
              { label: "France", value: "fr" },
              { label: "Italy", value: "it" },
              { label: "Spain", value: "es" },
              { label: "South Africa", value: "za" },
              { label: "Brazil", value: "br" },
              { label: "Mexico", value: "mx" },
              { label: "Singapore", value: "sg" },
              { label: "Malaysia", value: "my" },
              { label: "Indonesia", value: "id" },
              { label: "Philippines", value: "ph" },
              { label: "Other", value: "other" },
            ]}
          /> */}
          {/* <CustomSelect
            placeholder="Influencer Category"
            options={[
              { label: "Fashion & Style", value: "fashion" },
              { label: "Beauty & Makeup", value: "beauty" },
              { label: "Health & Fitness", value: "fitness" },
              { label: "Food & Cooking", value: "food" },
              { label: "Travel & Adventure", value: "travel" },
              { label: "Technology & Gadgets", value: "tech" },
              { label: "Gaming & Esports", value: "gaming" },
              { label: "Parenting & Family", value: "parenting" },
              { label: "Education & Learning", value: "education" },
              { label: "Business & Entrepreneurship", value: "business" },
              { label: "Finance & Investing", value: "finance" },
              { label: "Lifestyle & Vlogs", value: "lifestyle" },
              { label: "Music & Dance", value: "music" },
              { label: "Art & Design", value: "art" },
              { label: "Photography & Videography", value: "photography" },
              { label: "Sports & Outdoors", value: "sports" },
              { label: "Pets & Animals", value: "pets" },
              { label: "Automotive & Cars", value: "automotive" },
              { label: "Home & Interior Design", value: "home" },
              { label: "Other", value: "other" },
            ]}
          /> */}
        </div>
      </div>
    </section>
  );
};
