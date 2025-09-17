import { useNavigate, useSearch } from "@tanstack/react-router";
import type { UseFormReturn } from "react-hook-form";
import { useState } from "react";

// ui
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SheetClose } from "@/components/ui/sheet";

// components
import { CalendarPicker } from "@/components/shared/CustomDatePicker";
import { FileUpload } from "@/components/shared/CustomFileUpload";
import { CustomSelect } from "@/components/shared/CustomStyle";

// types
import type { GigFormValues } from "@/lib/types";

// helper
import { gigTypesByPlatform } from "@/lib/helper";

interface Step2DetailsProps {
  form: UseFormReturn<GigFormValues>;
  onBack: () => void;
  onSubmit: (values: GigFormValues) => void;
}

export function Step2Details({ form, onBack, onSubmit }: Step2DetailsProps) {
  const navigate = useNavigate();
  const search = useSearch({ from: "/_protected/gigs-management" }) as {
    category?: string;
    platform?: string;
  };
  const [isCustom, setIsCustom] = useState(false);
  const [isCustomOfferToCustomer, setIsCustomOfferToCustomer] = useState(false);
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        // className="space-y-6 p-6"
        className="flex flex-col h-[calc(100vh-7rem)]"
        noValidate
      >
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Campaign Title */}
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Campaign Title</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Campaign title"
                      {...field}
                      className="rounded-md"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="platform"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Platform</FormLabel>
                  <FormControl>
                    <CustomSelect
                      placeholder="Select Platform"
                      options={[
                        { label: "Qliq (Recomanded)", value: "Qliq" },
                        { label: "Instagram", value: "Instagram" },
                        { label: "YouTube", value: "YouTube" },
                        { label: "TikTok", value: "TikTok" },
                        { label: "Facebook", value: "Facebook" },
                        { label: "Twitter (X)", value: "Twitter" },
                        { label: "LinkedIn", value: "LinkedIn" },
                        // ✅ added
                      ]}
                      onChange={(val) => {
                        field.onChange(val); // update form state

                        // update query param
                        navigate({
                          to: "/gigs-management",
                          search: {
                            ...search,
                            platform: val.toLowerCase().replace(/\s+/g, "-"),
                          },
                        });
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Gig Type */}
            <FormField
              control={form.control}
              name="typeOfGig"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Gigs</FormLabel>
                  <FormControl>
                    <CustomSelect
                      placeholder="Category"
                      options={
                        gigTypesByPlatform[
                          search?.platform?.toLowerCase() as string
                        ] || gigTypesByPlatform.default
                      }
                      onChange={(val) => {
                        field.onChange(val); // update form state

                        // update query param
                        navigate({
                          to: "/gigs-management",
                          search: {
                            ...search,
                            category: val.toLowerCase().replace(/\s+/g, "-"),
                          },
                        });
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Target Reach */}
            <FormField
              control={form.control}
              name="target"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Reach</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Target Reach"
                      {...field}
                      className="rounded-md"
                      onChange={(e) => field.onChange(e.target.valueAsNumber)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {search?.category == "purchase" && (
              <>
                {/* customer offer */}
                <FormField
                  control={form.control}
                  name="customerDiscountPercentage"
                  render={({ field }) => {
                    return (
                      <FormItem>
                        <FormLabel>Offer to Customer</FormLabel>
                        <FormControl>
                          <div className="space-y-2">
                            {!isCustomOfferToCustomer && (
                              <CustomSelect
                                placeholder="Select Commission"
                                options={[
                                  { label: "5%", value: "5" },
                                  { label: "10%", value: "10" },
                                  { label: "15%", value: "15" },
                                  { label: "20%", value: "20" },
                                  { label: "25%", value: "25" },
                                  { label: "Custom", value: "custom" },
                                ]}
                                // value={field.value}
                                onChange={(val) => {
                                  console.log(val, "val");
                                  if (val === "custom") {
                                    setIsCustomOfferToCustomer(true);
                                    field.onChange(undefined); // reset value for custom input
                                  } else {
                                    field.onChange(Number(val));
                                  }
                                }}
                              />
                            )}

                            {isCustomOfferToCustomer && (
                              <Input
                                type="number"
                                placeholder="Enter custom %"
                                className="w-full rounded-md border px-3 py-2"
                                value={field.value || ""}
                                onChange={(e) =>
                                  field.onChange(Number(e.target.value))
                                }
                              />
                            )}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />
                {/* Influencer Commission */}
                <FormField
                  control={form.control}
                  name="influencerCommissionPercentage"
                  render={({ field }) => {
                    return (
                      <FormItem>
                        <FormLabel>
                          Influencer Commission (% of Total Sales)
                        </FormLabel>
                        <FormControl>
                          <div className="space-y-2">
                            {!isCustom && (
                              <CustomSelect
                                placeholder="Select Commission"
                                options={[
                                  { label: "5%", value: "5" },
                                  { label: "10%", value: "10" },
                                  { label: "15%", value: "15" },
                                  { label: "20%", value: "20" },
                                  { label: "25%", value: "25" },
                                  { label: "Custom", value: "custom" },
                                ]}
                                // value={field.value}
                                onChange={(val) => {
                                  if (val === "custom") {
                                    setIsCustom(true);
                                    field.onChange(undefined); // reset value for custom input
                                  } else {
                                    field.onChange(Number(val));
                                  }
                                }}
                              />
                            )}

                            {isCustom && (
                              <Input
                                type="number"
                                placeholder="Enter custom %"
                                className="w-full rounded-md border px-3 py-2"
                                // value={field.value + "%" || ""}
                                onChange={(e) =>
                                  field.onChange(Number(e.target.value))
                                }
                              />
                            )}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />
              </>
            )}
            {search?.category !== "purchase" && (
              <div className="col-span-2">
                {/* Price */}

                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Amount</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Price"
                          className="rounded-md"
                          {...field}
                          onChange={(e) =>
                            field.onChange(e.target.valueAsNumber)
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}
            {/* Start Date */}
            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Start Date</FormLabel>
                  <FormControl>
                    <CalendarPicker
                      label="StartDate"
                      onChange={field.onChange}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* End Date */}
            <FormField
              control={form.control}
              name="endDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>End Date</FormLabel>
                  <FormControl>
                    <CalendarPicker label="EndDate" onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Description */}
            <div className="col-span-2">
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Description" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* File Upload */}
            <div className="col-span-2">
              <FormField
                control={form.control}
                name="file"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>File Upload</FormLabel>
                    <FormControl>
                      <FileUpload
                        onChange={async (file) => {
                          console.log(file, "file from upload");
                          field.onChange(file);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4 p-6 border-t bg-white">
          <SheetClose>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
          <Button variant="outline" onClick={onBack} type="button">
            Back
          </Button>
          <Button type="submit">Add</Button>
        </div>
      </form>
    </Form>
  );
}
