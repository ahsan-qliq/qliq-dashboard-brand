// ui
import { Checkbox } from "@/components/ui/checkbox";

// types
import type { GigAssignmentT } from "@/lib/types";

// --- Components ---
export const GigCard = ({
  gig,
  checked,
  onToggle,
}: {
  gig: GigAssignmentT;
  checked: boolean;
  onToggle: () => void;
}) => (
  <div className="p-6 border border-gray-200 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      {/* Gig & Influencer */}
      <div className="flex items-center gap-4 md:gap-6">
        <Checkbox checked={checked} onCheckedChange={onToggle} />
        <div>
          <h3 className="text-lg md:text-xl font-semibold">GIG & INFLUENCER</h3>
          <p className="text-gray-700 font-medium">{gig.gigId.title}</p>
          <span className="text-gray-400 text-sm">
            {gig.influencerId?.name}
          </span>
        </div>
      </div>

      {/* Status */}
      <div>
        <h3 className="text-lg md:text-xl font-semibold">STATUS</h3>
        <span className="inline-block mt-1 px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-700">
          {gig.influencerApprovalStatus}
        </span>
      </div>

      {/* Task Progress */}
      <div>
        <h3 className="text-lg md:text-xl font-semibold">TASK PROGRESS</h3>
        <p className="text-gray-700 mt-1">
          {gig.taskProgress || "Not Started"}
        </p>
      </div>

      {/* Payment */}
      <div className="text-right">
        <h3 className="text-lg md:text-xl font-semibold">PAYMENT</h3>
        <p className="text-gray-500 mt-1">Success Amount</p>
        <p className="text-2xl font-bold text-primary mt-1">
          ${gig.gigId.amount}
        </p>
      </div>
    </div>
  </div>
);
