import { useEffect, useMemo, useState } from "react";
import { useLoaderData, useNavigate, useSearch } from "@tanstack/react-router";

// ui
import { Button } from "@/components/ui/button";

// components
import { Heading } from "@/components/shared/Heading";

// routes-components
import { DataTable } from "@/components/shared/data-table";

// helper
import { GigColumns } from "./components/helper";

// modal
import { CreateGig } from "./modal/CreateGig";

// types
import type { GigAssignmentT, InfluencerValidationSearchT } from "@/lib/types";
import { PaymentSummary } from "./components/PaymentSummary";
import { GigCard } from "./components/GigCard";
import clsx from "clsx";

export const GigsManagement = () => {
  const [selectedId, setSelectedId] = useState("");
  const [selectedItems, setSelectedItems] = useState<GigAssignmentT[]>([]);
  const [selectedGigs, setSelectedGigs] = useState<string[]>([]);
  const navigate = useNavigate();

  const { gigs } = useLoaderData({
    from: "/_protected/gigs-management",
  });
  const search = useSearch({
    from: "/_protected/gigs-management",
  }) as InfluencerValidationSearchT;

  const tabHandler = (tab: "all" | "pay") => {
    navigate({
      to: "/gigs-management",
      search: {
        ...search,
        tab,
      },
    });
  };
  const getEligibleGigs = (gigs: GigAssignmentT[]) =>
    gigs?.filter(
      (item) =>
        item.influencerApprovalStatus === "Accepted" &&
        item.gigId?.amount > 0 &&
        item.paymentStatus !== "Paid"
    ) || [];

  const calculateTotals = (gigs: GigAssignmentT[], selected: string[]) => {
    const subtotal =
      gigs
        .filter((g) => selected.includes(g._id))
        .reduce((sum, g) => sum + g.gigId.amount, 0) || 0;

    const vat = subtotal * 0.05;
    const total = subtotal + vat;

    return { subtotal, vat, total };
  };

  const eligibleGigs = useMemo(() => getEligibleGigs(gigs), [gigs]);

  // Select all handler
  const handleSelectAll = () => {
    setSelectedGigs(
      selectedGigs.length === eligibleGigs.length
        ? []
        : eligibleGigs.map((g) => g._id)
    );
  };

  // Preselect all unpaid + accepted gigs
  useEffect(() => {
    setSelectedGigs(eligibleGigs.map((g) => g._id));
  }, [gigs]);

  const { subtotal, vat, total } = useMemo(
    () => calculateTotals(gigs, selectedGigs),
    [gigs, selectedGigs]
  );
  console.log(selectedItems, "SelectedItems");

  return (
    <div className="container max-w-full overflow-x-clip">
      <Heading title={"Gigs"} />
      <div className="mt-6">
        <div className="flex items-center justify-between gap-3 bg-white p-4">
          <div className="flex gap-2">
            <Button
              onClick={() => tabHandler("all")}
              className={clsx("bg-white rounded-md border text-black", {
                "bg-primary text-white": search.tab === "all",
              })}
            >
              All
            </Button>
            <Button
              onClick={() => tabHandler("pay")}
              className={clsx("bg-white rounded-md border text-black", {
                "bg-primary text-white": search.tab === "pay",
              })}
            >
              Pay Accepted Gigs
            </Button>
          </div>
          <div className="">
            <CreateGig />
          </div>
        </div>
        {search.tab === "all" ? (
          <DataTable
            data={gigs}
            columns={GigColumns()}
            pageSize={10}
            getRowId={(r) => r.id}
            selectedId={selectedId}
            onSelectChange={(id) => setSelectedId(id as string)}
          />
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left: List */}
            <div className="md:col-span-2 space-y-4">
              {/* Controls */}
              <div className="flex items-center justify-between text-gray-700 text-sm bg-white p-4 rounded-2xl">
                <Button
                  variant={"outline"}
                  onClick={handleSelectAll}
                  className="bg-white transition"
                >
                  {selectedGigs.length === eligibleGigs.length
                    ? "Unselect All"
                    : "Select All"}
                </Button>
                <span>
                  {selectedGigs.length} / {eligibleGigs.length} selected
                </span>
              </div>

              {/* Gig Cards */}
              {eligibleGigs.map((gig) => (
                <GigCard
                  key={gig._id}
                  gig={gig}
                  checked={selectedGigs.includes(gig._id)}
                  onToggle={() => {
                    setSelectedGigs((prev) =>
                      prev.includes(gig._id)
                        ? prev.filter((id) => id !== gig._id)
                        : [...prev, gig._id]
                    );
                    setSelectedItems((prev) =>
                      prev.some((g) => g._id === gig._id)
                        ? prev.filter((g) => g._id !== gig._id)
                        : [...prev, gig]
                    );
                  }}
                />
              ))}
            </div>

            {/* Right: Summary */}
            <PaymentSummary
              eligibleGigs={eligibleGigs}
              selectedGigs={selectedGigs}
              subtotal={subtotal}
              vat={vat}
              total={total}
            />
          </div>
        )}
      </div>
    </div>
  );
};
