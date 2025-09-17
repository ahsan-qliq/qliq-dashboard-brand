import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// ui
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { SheetClose } from "@/components/ui/sheet";
import { CustomSelect } from "@/components/shared/CustomStyle";
import { Textarea } from "@/components/ui/textarea";
import { FileUpload } from "@/components/shared/CustomFileUpload";

const formSchema = z.object({
  campaignTitle: z.string("Campaign title is required"),
  category: z.string("Category is required"),
  location: z.string("Location is required"),
  currency: z.string("Currency is requiredƒ"),
  description: z.string("Description is required"),
  uploadfile: z.file().optional(),
});

type FormData = z.infer<typeof formSchema>;

export const CreateCampaign = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    // defaultValues: { totalAmount: number, influencer: [""] },
  });

  async function onSubmit(values: FormData) {
    // alert(values);
    console.log("Submitted:", values);
  }

  return (
    <Dialog>
      <DialogTrigger>
        {" "}
        <Button className="text-black bg-white border border-primary rounded-full flex gap-2 w-full lg:w-fit">
          <img src={"/assets/images/plus.svg"} alt="qoyn" />
          Create Campaigns
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white rounded-2xl md:max-w-md md:rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-xl">
            Create<span className="text-primary text-3xl"> Campaign </span>
          </DialogTitle>
          <DialogDescription className="pt-6">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6 "
                noValidate
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Email Field */}
                  <FormField
                    control={form.control}
                    name="campaignTitle"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Campaign Title</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="Campaign title"
                            {...field}
                            value={field.value ?? ""}
                            onChange={(e) => field.onChange(e.target.value)}
                            className="h-10 rounded-md border border-primary"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Category</FormLabel>
                        <FormControl>
                          <CustomSelect
                            onChange={(f) => field.onChange(f)}
                            placeholder="Category"
                            options={[
                              { label: "Electronics", value: "electronics" },
                              { label: "Fashion & Apparel", value: "fashion" },
                              {
                                label: "Home & Kitchen",
                                value: "home_kitchen",
                              },
                              {
                                label: "Beauty & Personal Care",
                                value: "beauty",
                              },
                              { label: "Sports & Outdoors", value: "sports" },
                              { label: "Toys & Games", value: "toys" },
                              { label: "Books & Stationery", value: "books" },
                              {
                                label: "Automotive & Accessories",
                                value: "automotive",
                              },
                              { label: "Health & Wellness", value: "health" },
                              { label: "Grocery & Food", value: "grocery" },
                            ]}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Location</FormLabel>
                        <FormControl>
                          <CustomSelect
                            placeholder="Location"
                            onChange={(fv) => field.onChange(fv)}
                            options={[
                              { label: "Abu Dhabi", value: "abu_dhabi" },
                              { label: "Dubai", value: "dubai" },
                              { label: "Sharjah", value: "sharjah" },
                              { label: "Ajman", value: "ajman" },
                              {
                                label: "Ras Al Khaimah",
                                value: "ras_al_khaimah",
                              },
                              { label: "Fujairah", value: "fujairah" },
                              {
                                label: "Umm Al Quwain",
                                value: "umm_al_quwain",
                              },
                            ]}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="currency"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Currency</FormLabel>
                        <FormControl>
                          <CustomSelect
                            placeholder="Currency"
                            onChange={field.onChange}
                            options={[
                              { label: "AED – UAE Dirham", value: "AED" },
                              { label: "USD – US Dollar", value: "USD" },
                              { label: "EUR – Euro", value: "EUR" },
                              { label: "GBP – British Pound", value: "GBP" },
                              { label: "INR – Indian Rupee", value: "INR" },
                              { label: "SAR – Saudi Riyal", value: "SAR" },
                              { label: "QAR – Qatari Riyal", value: "QAR" },
                              { label: "KWD – Kuwaiti Dinar", value: "KWD" },
                              { label: "OMR – Omani Rial", value: "OMR" },
                              { label: "BHD – Bahraini Dinar", value: "BHD" },
                              { label: "PKR – Pakistani Rupee", value: "PKR" },
                              { label: "BDT – Bangladeshi Taka", value: "BDT" },
                              { label: "CNY – Chinese Yuan", value: "CNY" },
                              { label: "JPY – Japanese Yen", value: "JPY" },
                              { label: "CAD – Canadian Dollar", value: "CAD" },
                              {
                                label: "AUD – Australian Dollar",
                                value: "AUD",
                              },
                            ]}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="col-span-2">
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>Decription</FormLabel>
                          <FormControl>
                            <Textarea
                              className="rounded-xl h-10 border border-primary"
                              placeholder="Description"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="col-span-2">
                    <FormField
                      control={form.control}
                      name="uploadfile"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>File Upload</FormLabel>
                          <FormControl>
                            <FileUpload onChange={field.onChange} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end gap-4">
                  <SheetClose>
                    <Button className="bg-white border border-primary rounded-xl text-black hover:bg-white">
                      Cancel
                    </Button>
                  </SheetClose>

                  <Button
                    className="bg-white border border-primary rounded-xl text-black"
                    type="submit"
                    disabled={
                      form.formState.isSubmitting || !form.formState.isValid
                    }
                  >
                    {form.formState.isSubmitting ? "Saving..." : "Add"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};
