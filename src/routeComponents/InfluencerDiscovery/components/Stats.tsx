// components

// route-components
import { StatsCard } from "@/lib/helper";
import { Settings } from "lucide-react";

export const Stats = () => {
  return (
    <section className="grid grid-cols-1 gap-3 max-w-full md:gap-6 md:grid-cols-2 lg:grid-cols-4">
      {StatsCard?.map(({ label, textColor }) => (
        <div
          key={label}
          className={`p-4 rounded-2xl flex flex-col justify-between bg-white`}
        >
          <div className="flex items-start justify-between">
            <p className="text-sm font-medium w-[220px]">{label}</p>
            <div className="bg-primary/20 rounded-full p-3">
              <Settings size={18} className="text-primary"/>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <h1
              style={{
                color: `${textColor}`,
              }}
            >
              1.7K
            </h1>
          </div>
        </div>
      ))}
    </section>
  );
};
