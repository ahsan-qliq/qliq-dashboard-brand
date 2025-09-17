//  ui
import { Button } from "@/components/ui/button";

// types
import type { GigAssignmentT } from "@/lib/types";

import { successfullFees } from "@/api/services/gigs";

export const PaymentSummary = ({
  subtotal,
  vat,
  total,
  selectedGigs,
  eligibleGigs,
}: {
  subtotal: number;
  vat: number;
  total: number;
  selectedGigs: string[];
  eligibleGigs: GigAssignmentT[];
}) => {
  const onHandlePay = async () => {
    const selectedGigObjects = await eligibleGigs.filter((gig) =>
      selectedGigs.includes(gig._id)
    );
    const data = selectedGigObjects?.map((items: GigAssignmentT) => {
      return {
        productName: items.gigId.title,
        gigAssignmentId: items._id,
        gigId: items.gigId._id,
        influencerId: items.influencerId._id,
        amount: items.gigId.amount,
        vat: items.gigId.amount * 0.05,
        totalAmount: items.gigId.amount + items.gigId.amount * 0.05,
      };
    });
    try {
      const response = await successfullFees(data);
      console.log(response);
      if (response?.success) {
        window.open(response?.checkoutUrl, "_blank");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onHandlePayement = async (selected: GigT) => {
    const data = {
      gigAssignmentId: selected._id,
      gigId: selected.gigId._id,
      brandId: selected.brandId,
      influencerId: selected.influencerId._id,
      amount: selected.gigId.amount,
    };
  };
  return (
    <div className="p-6 border border-gray-200 bg-white rounded-2xl shadow-md space-y-4 sticky top-6 self-start">
      <h3 className="text-lg font-semibold">Payment Summary</h3>

      <div className="flex items-center justify-between text-gray-700">
        <span>Subtotal</span>
        <span className="font-medium">${subtotal}</span>
      </div>

      <div className="flex items-center justify-between text-gray-700">
        <span>VAT (5%)</span>
        <span className="font-medium">${vat.toFixed(2)}</span>
      </div>

      <hr className="my-2" />

      <div className="flex items-center justify-between text-lg font-semibold text-primary">
        <span>Total To Pay</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <Button
        className="w-full px-6 py-3 bg-primary text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition"
        disabled={total <= 0}
        onClick={onHandlePay}
      >
        Pay Now
      </Button>
    </div>
  );
};
