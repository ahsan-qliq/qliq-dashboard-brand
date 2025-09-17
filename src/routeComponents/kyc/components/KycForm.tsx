import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {  useNavigate } from "@tanstack/react-router";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import { kycSchema, type KycFormValues } from "@/validation/validation.schema";

const KycForm = () => {
  const form = useForm<KycFormValues>({
    resolver: zodResolver(kycSchema),
    defaultValues: {
      email: "",
      password: "",
      passportImage: null,
      emiratesId: "",
      emirateImage: null,
      companyName: "",
      companywebsite: "",
      tradelicense: "",
      tradeImage: null,
      vatcertificate: "",
      vatImage: null,
    },
  });
  const navigate = useNavigate();

  function onSubmit(values: KycFormValues) {
    console.log("KYC Form submitted:", values);
     navigate({ to: "/connect-store" })
  }

  return (
    <div className="text-black w-full space-y-5 sm:space-y-7 pr-7 max-h-[500px]">
      <div className="space-y-3 sm:space-y-5 text-center sm:text-left">
        <h1 className="font-semibold text-3xl sm:text-4xl">
          Let’s Complete Your KYC
        </h1>
        <p className="font-semibold text-sm sm:text-base ml-1">
          Please upload the required documents below
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 sm:space-y-7"
        >
          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    className="rounded-xl border-gray-300 py-5 px-3"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          {/* Password */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    className="rounded-xl border-gray-300 py-5 px-3"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          {/* Passport Upload */}
          <FormField
            control={form.control}
            name="passportImage"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Passport</FormLabel>
                <FormControl>
                  <div>
                    <label
                      htmlFor="passport-upload"
                      className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl cursor-pointer p-6 hover:border-blue-500 transition"
                    >
                      <Upload className="w-8 h-8 text-gray-500 mb-2" />
                      <span className="text-sm font-medium text-gray-700">
                        Click to upload
                      </span>
                      <span className="text-xs text-gray-500 mt-1">
                        SVG, PNG, JPG (Max. 1MB)
                      </span>
                    </label>
                    <input
                      id="passport-upload"
                      type="file"
                      accept=".svg,.png,.jpg,.jpeg"
                      className="hidden"
                      onChange={(e) => field.onChange(e.target.files?.[0])}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          {/* Emirates ID */}
          <FormField
            control={form.control}
            name="emiratesId"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Emirates ID</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    className="rounded-xl border-gray-300 py-5 px-3"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          {/* Emirates ID Upload */}
          <FormField
            control={form.control}
            name="emirateImage"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div>
                    <label
                      htmlFor="emirates-upload"
                      className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl cursor-pointer p-6 hover:border-blue-500 transition"
                    >
                      <Upload className="w-8 h-8 text-gray-500 mb-2" />
                      <span className="text-sm font-medium text-gray-700">
                        Click to upload
                      </span>
                      <span className="text-xs text-gray-500 mt-1">
                        SVG, PNG, JPG (Max. 1MB)
                      </span>
                    </label>
                    <input
                      id="emirates-upload"
                      type="file"
                      accept=".svg,.png,.jpg,.jpeg"
                      className="hidden"
                      onChange={(e) => field.onChange(e.target.files?.[0])}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          {/* Company Name */}
          <FormField
            control={form.control}
            name="companyName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Company Name</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    className="rounded-xl border-gray-300 py-5 px-3"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          {/* Company Website */}
          <FormField
            control={form.control}
            name="companywebsite"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Company Website</FormLabel>
                <FormControl>
                  <Input
                    type="url"
                    className="rounded-xl border-gray-300 py-5 px-3"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          {/* Trade License */}
          <FormField
            control={form.control}
            name="tradelicense"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Trade License</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    className="rounded-xl border-gray-300 py-5 px-3"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          {/* Trade License Upload */}
          <FormField
            control={form.control}
            name="tradeImage"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div>
                    <label
                      htmlFor="trade-upload"
                      className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl cursor-pointer p-6 hover:border-blue-500 transition"
                    >
                      <Upload className="w-8 h-8 text-gray-500 mb-2" />
                      <span className="text-sm font-medium text-gray-700">
                        Click to upload
                      </span>
                      <span className="text-xs text-gray-500 mt-1">
                        SVG, PNG, JPG (Max. 1MB)
                      </span>
                    </label>
                    <input
                      id="trade-upload"
                      type="file"
                      accept=".svg,.png,.jpg,.jpeg"
                      className="hidden"
                      onChange={(e) => field.onChange(e.target.files?.[0])}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          {/* VAT Certificate */}
          <FormField
            control={form.control}
            name="vatcertificate"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">VAT Certificate</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    className="rounded-xl border-gray-300 py-5 px-3"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          {/* VAT Upload */}
          <FormField
            control={form.control}
            name="vatImage"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div>
                    <label
                      htmlFor="vat-upload"
                      className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl cursor-pointer p-6 hover:border-blue-500 transition"
                    >
                      <Upload className="w-8 h-8 text-gray-500 mb-2" />
                      <span className="text-sm font-medium text-gray-700">
                        Click to upload
                      </span>
                      <span className="text-xs text-gray-500 mt-1">
                        SVG, PNG, JPG (Max. 1MB)
                      </span>
                    </label>
                    <input
                      id="vat-upload"
                      type="file"
                      accept=".svg,.png,.jpg,.jpeg"
                      className="hidden"
                      onChange={(e) => field.onChange(e.target.files?.[0])}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          <div className="flex flex-col gap-4 sm:gap-6 mt-7">
            <Button
              type="submit"
              className="w-full rounded-3xl py-5 bg-[#0082FF3D] text-[#0082FF] hover:bg-[#0082FF66] transition"
            >
            Upload
            </Button>

            <div className="flex flex-row gap-4">
              <Button
                type="button"
                className="w-full rounded-3xl border py-5 border-blue-500 text-blue-500 hover:bg-blue-50 transition"
                onClick={() => navigate({ to: "/connect-store" })}
              >
                Back
              </Button>
              <Button
                type="button"
                className="w-full rounded-3xl border py-5 border-blue-500 text-blue-500 hover:bg-blue-50 transition"
                onClick={() => navigate({ to: "/choose-category" })}
              >
                Skip
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default KycForm;
