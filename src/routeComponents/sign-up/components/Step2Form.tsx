import { useState } from "react";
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
import PasswordToggle from "@/components/shared/PasswordToggle";

const step2Schema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    verifyPassword: z.string().min(6, "Verify your password"),
    email: z.string().email("Enter a valid email"),
    verifyEmail: z.string().email("Verify your email"),
  })
  .refine((data) => data.password === data.verifyPassword, {
    message: "Passwords must match",
    path: ["verifyPassword"],
  })
  .refine((data) => data.email === data.verifyEmail, {
    message: "Emails must match",
    path: ["verifyEmail"],
  });

export type Step2FormValues = z.infer<typeof step2Schema>;

interface Step2FormProps {
  initialEmail?: string;
  onBack: () => void;
  onSubmit: (data: Step2FormValues) => void;
}

const Step2Form: React.FC<Step2FormProps> = ({ initialEmail, onBack, onSubmit }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showVerifyPassword, setShowVerifyPassword] = useState(false);

const form = useForm<Step2FormValues>({
  resolver: zodResolver(step2Schema),
  defaultValues: {
    password: "",
    verifyPassword: "",
    email: initialEmail ?? "",      // <- FIX HERE
    verifyEmail: initialEmail ?? "", // <- FIX HERE
  },
});


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    {...field}
                    type={showPassword ? "text" : "password"}
                    className="rounded-xl border-gray-300 py-5 px-3 pr-12"
                  />
                  <PasswordToggle show={showPassword} onToggle={() => setShowPassword(!showPassword)} />
                </div>
              </FormControl>
              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="verifyPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Verify Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    {...field}
                    type={showVerifyPassword ? "text" : "password"}
                    className="rounded-xl border-gray-300 py-5 px-3 pr-12"
                  />
                  <PasswordToggle show={showVerifyPassword} onToggle={() => setShowVerifyPassword(!showVerifyPassword)} />
                </div>
              </FormControl>
              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input {...field} className="rounded-xl border-gray-300 py-5 px-3" />
              </FormControl>
              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="verifyEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Verify Email</FormLabel>
              <FormControl>
                <Input {...field} className="rounded-xl border-gray-300 py-5 px-3" />
              </FormControl>
              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />

        {/* Buttons */}
        <div className="flex flex-row gap-4">
          <Button
            type="button"
            className="w-full rounded-3xl border py-5 border-blue-500 text-blue-500 hover:bg-blue-50 transition"
            onClick={onBack}
          >
            Back
          </Button>
          <Button
            type="submit"
            className="w-full rounded-3xl bg-blue-200 py-5 text-blue-600 hover:bg-blue-300 transition"
          >
            Submit
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default Step2Form;
