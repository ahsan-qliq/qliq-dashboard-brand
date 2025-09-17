// components/CreateGig/index.tsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoaderData, useSearch } from "@tanstack/react-router";
import { useAppToast } from "@/hook/useAppToast";

// ui
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

// route-components
import { Step1Influencer } from "../components/Step1Influencer";
import { Step2Details } from "../components/Step2Details";

// api
import { createGig, uploadFile } from "@/api/services/gigs";

// types
import type { GigFormValues } from "@/lib/types";

// helper
import { FormSchema } from "../components/helper";

export const CreateGig = () => {
  const toast = useAppToast();
  const { influencers } = useLoaderData({
    from: "/_protected/gigs-management",
  });
  console.log(influencers, 37)
  const search = useSearch({ from: "/_protected/gigs-management" }) as {
    category?: string;
    platform?: string;
    influencers?: string[];
  };
  const [step, setStep] = useState<1 | 2>(1);
  const form = useForm({
    resolver: zodResolver(FormSchema),
    mode: "onChange",
  });

  const onSubmit = async (values: GigFormValues) => {
    let file;
    if (values.file) {
      file =
        values.file && typeof values.file === "object"
          ? await uploadFile(values.file)
          : undefined;
    }
    const data = {
      title: values.title,
      description: values.description,
      platform: values.platform,
      typeOfGig: values.typeOfGig,
      customerDiscountPercentage: values.customerDiscountPercentage,
      influencerCommissionPercentage: values.influencerCommissionPercentage,
      startDate: values.startDate,
      endDate: values.endDate,
      target: values.target,
      amount: values.amount ?? 0,
      status: "PendingApproval",
      assignedUsers: search?.influencers ?? [],
      file: file,
    };
    try {
      const apiResponse = await createGig(data);
      if (apiResponse?.sucess) {
        toast.success("Gigs Created Successfully", apiResponse.mesaage);
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error("Failed to Create Gigs", error.message);
      } else {
        toast.error("Failed to Create Gigs", String(error));
      }
    }
  };

  return (
    <Sheet>
      <SheetTrigger
      // className="text-sm py-2 px-4 bg-white text-black border border-primary rounded-full hover:bg-primary hover:border-primary/20 hover:text-white"
      >
        <div className="">
          <Button variant={"qliq"} className="flex">
            {/* <Plus className="text-primary bg-primary/20 rounded-full" size={12} /> */}
            Create Gig
          </Button>
        </div>
      </SheetTrigger>
      <SheetContent side="left" className="w-3/4 bg-white">
        <SheetHeader className="border-b pb-4 p-6">
          <SheetTitle className="text-2xl font-semibold">
            {step === 1 ? "Create a New Gig" : "Gig Details"}
          </SheetTitle>
          <SheetDescription>
            {step === 1
              ? "Step 1: Select influencers for your campaign."
              : "Step 2: Provide the details for your new gig."}
          </SheetDescription>
        </SheetHeader>

        {step === 1 && (
          <Step1Influencer
            influencers={influencers}
            selected={[]}
            toggleInfluencer={(id) => {
              const searchParams = new URLSearchParams(window.location.search);
              const existingIds =
                searchParams.get("influencerId")?.split(",") || [];
              const updatedIds = existingIds.includes(id.toString())
                ? existingIds.filter(
                    (existingId) => existingId !== id.toString()
                  )
                : [...existingIds, id.toString()];

              // Update the URL param
              if (updatedIds.length > 0) {
                searchParams.set("influencerId", updatedIds.join(","));
              } else {
                searchParams.delete("influencerId");
              }

              const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
              window.history.pushState({}, "", newUrl);
            }}
            onNext={() => setStep(2)}
          />
        )}

        {step === 2 && (
          <Step2Details
            form={form}
            onBack={() => setStep(1)}
            onSubmit={onSubmit}
          />
        )}
      </SheetContent>
    </Sheet>
  );
};
