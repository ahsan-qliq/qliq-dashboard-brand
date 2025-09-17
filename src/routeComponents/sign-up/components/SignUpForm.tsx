import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useState } from "react";
import Step2Form, { type Step2FormValues } from "./Step2Form";
import { useNavigate } from "@tanstack/react-router";

const step1Schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  mobile: z
    .string()
    .regex(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number"),
  gender: z.string().refine((val) => val === "male" || val === "female", {
    message: "Select a gender",
  }),
});

type Step1Values = z.infer<typeof step1Schema>;

const SignUpForm = () => {
  const [step, setStep] = useState(1);
  const [step1Data, setStep1Data] = useState<Partial<Step1Values>>({});
  const navigate = useNavigate();

  const step1Form = useForm<Step1Values>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      name: step1Data.name ?? "",
      email: step1Data.email ?? "",
      mobile: step1Data.mobile ?? "",
      gender: step1Data.gender ?? "",
    },
  });

  const handleStep1Next = (values: Step1Values) => {
    setStep1Data(values);
    setStep(2);
  };

  const handleFinalSubmit = (step2Values: Step2FormValues) => {
    const finalData = { ...step1Data, ...step2Values };
    console.log("Final API data:", finalData);
    navigate({ to: "/claim-profile" });
  };

  return (
    <div className="text-black w-full mx-auto space-y-5 sm:space-y-7 ">
      <div className="space-y-2 text-center sm:text-left">
        <h1 className="font-semibold text-2xl sm:text-3xl lg:text-4xl">
          Create Your Account
        </h1>
      </div>
      {step === 1 && (
        <Form {...step1Form}>
          <form onSubmit={step1Form.handleSubmit(handleStep1Next)}>
            <div className="space-y-5">
              <FormField
                control={step1Form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        className="rounded-xl border-gray-300 py-5 px-3"
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />

              <FormField
                control={step1Form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        className="rounded-xl border-gray-300 py-5 px-3"
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />

              <FormField
                control={step1Form.control}
                name="mobile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mobile Number</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        className="rounded-xl border-gray-300 py-5 px-3"
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />

              <FormField
                control={step1Form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Select Gender</FormLabel>
                    <FormControl>
                      <ToggleGroup
                        type="single"
                        value={field.value}
                        onValueChange={field.onChange}
                        className="flex gap-3"
                      >
                        <ToggleGroupItem
                          value="male"
                          className="px-6 py-3 w-full rounded-xl border border-[#0082FF] data-[state=on]:bg-[#0082FF] data-[state=on]:text-white"
                        >
                          Male
                        </ToggleGroupItem>
                        <ToggleGroupItem
                          value="female"
                          className="px-6 py-3 w-full rounded-xl border border-[#0082FF] data-[state=on]:bg-[#0082FF] data-[state=on]:text-white"
                        >
                          Female
                        </ToggleGroupItem>
                      </ToggleGroup>
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col gap-4 sm:gap-7 mt-10">
              <Button
                type="button"
                className="w-full rounded-3xl border py-5 bg-white border-blue-500 text-blue-500 hover:bg-blue-50 transition"
              >
                Referral Code
              </Button>

              <div className="flex flex-row gap-4">
                <Button
                  type="button"
                  className="w-full bg-white rounded-3xl border py-5 border-blue-500 text-blue-500 hover:bg-blue-50 transition"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  className="w-full rounded-3xl bg-blue-200 py-5 text-blue-600 hover:bg-blue-300 transition"
                >
                  Next
                </Button>
              </div>
            </div>
          </form>
        </Form>
      )}

      {step === 2 && step1Data.email && (
        <Step2Form
          initialEmail={step1Data.email}
          onBack={() => setStep(1)}
          onSubmit={handleFinalSubmit}
        />
      )}
    </div>
  );
};

export default SignUpForm;
