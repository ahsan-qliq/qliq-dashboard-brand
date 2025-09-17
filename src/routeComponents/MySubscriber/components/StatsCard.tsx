import { TrendingUp, type LucideIcon } from "lucide-react";

type StatsCardT = {
  title: string;
  currentCount: number;
  potentialcount: number | undefined;
  labelcurrent: string;
  labelPotential: string | undefined;
  Icon: LucideIcon;
  btnLabel: string;
};

export default function StatsCard({
  title,
  currentCount,
  potentialcount,
  labelcurrent,
  labelPotential,
  Icon,
  btnLabel,
}: StatsCardT) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full justify-between">
      {/* Header */}
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
          <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
            <Icon className="w-4 h-4 text-primary/80" />
          </div>
        </div>

        {/* Current Partners Metric */}
        <div className="mb-8">
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-5xl font-bold text-gray-900">
              {currentCount}
            </span>
            <div className="flex items-center gap-1 px-2 py-1 bg-green-50 rounded-lg">
              <TrendingUp className="w-3 h-3 text-green-600" />
              <span className="text-sm font-medium text-green-600">+15%</span>
            </div>
          </div>
          <p className="text-gray-600 text-sm">{labelcurrent}</p>
        </div>

        {/* Potential Partners Metric */}
        {/* {potentialcount && labelPotential && ( */}
          <div className="mb-8">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-5xl font-bold text-gray-900">
                {potentialcount}
              </span>
              <div className="flex items-center gap-1 px-2 py-1 bg-green-50 rounded-lg">
                <TrendingUp className="w-3 h-3 text-green-600" />
                <span className="text-sm font-medium text-green-600">+15%</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm">{labelPotential}</p>
          </div>
        {/* )} */}
      </div>

      {/* View Partners Button */}
      <div className="px-6 pb-6">
        <button className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2">
          <Icon className="w-4 h-4" />
          {btnLabel}
        </button>
      </div>
    </div>
  );
}
