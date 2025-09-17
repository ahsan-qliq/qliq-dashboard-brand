import { ArrowUpRight, Users } from "lucide-react";

export default function Stats() {
  return (
    <div className="bg-gray-50 rounded-2xl shadow-sm p-6 border border-gray-100">
      {/* Header */}
      <div className="flex justify-between items-start">
        <h2 className="text-lg font-semibold text-gray-800">Influencer</h2>
        <div className="bg-emerald-100 p-2 rounded-lg">
          <ArrowUpRight className="h-5 w-5 text-emerald-600" />
        </div>
      </div>

      {/* Current Influencer Partners */}
      <div className="mt-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-gray-900">50</span>
          <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 text-sm font-medium px-2 py-1 rounded-md">
            <ArrowUpRight className="h-3 w-3" />
            +15%
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Current Influencer Partners
        </p>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 my-6" />

      {/* Potential Influencer Partners */}
      <div>
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-gray-900">25</span>
          <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 text-sm font-medium px-2 py-1 rounded-md">
            <ArrowUpRight className="h-3 w-3" />
            +15%
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Potential Influencer Partners
        </p>
      </div>

      {/* Button */}
      <button className="mt-6 w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-3 rounded-xl transition">
        <Users className="h-4 w-4" />
        View Partners
      </button>
    </div>
  );
}
