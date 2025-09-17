import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { forgetPasswordSchema, type ForgetPasswordFormValues } from "@/validation/validation.schema";




const ForgotPasswordForm = () => {
  const form = useForm<ForgetPasswordFormValues>({
    resolver: zodResolver(forgetPasswordSchema),
    defaultValues: {
      email: "",
      verifyEmail: "",
      password: "",
      verifyPassword: "",
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showVerifyPassword, setShowVerifyPassword] = useState(false);

  const onSubmit = (values: ForgetPasswordFormValues) => {
    console.log("Form submitted:", values);
  };

  return (
    <div className="text-black w-full mx-auto space-y-5 sm:space-y-7">
      <div className="space-y-3 sm:space-y-5 text-center sm:text-left">
        <h1 className="font-semibold text-3xl sm:text-4xl">Forget Password</h1>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 sm:space-y-7"
        >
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
                <div className="flex justify-between text-sm font-semibold">
                  {" "}
                  <span>Please check your email for the OTP</span>{" "}
                  <span
                    className=" cursor-pointer hover:underline"
                    onClick={() => {
                      console.log("Resend OTP clicked");
                    }}
                  >
                    {" "}
                    Resend OTP{" "}
                  </span>{" "}
                </div>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="verifyEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Verify Email</FormLabel>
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

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      className="rounded-xl border-gray-300 py-5 px-3 pr-12"
                      {...field}
                    />
                    <PasswordToggle
                      show={showPassword}
                      onToggle={() => setShowPassword(!showPassword)}
                    />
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
                <FormLabel className="font-semibold">Verify Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showVerifyPassword ? "text" : "password"}
                      className="rounded-xl border-gray-300 py-5 px-3 pr-12"
                      {...field}
                    />
                    <PasswordToggle
                      show={showVerifyPassword}
                      onToggle={() =>
                        setShowVerifyPassword(!showVerifyPassword)
                      }
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              type="submit"
              className="w-full rounded-3xl border py-5 border-blue-500 text-blue-500 hover:bg-blue-50 transition"
            >
              Create Account
            </Button>
            <Button
              type="button"
              className="w-full rounded-3xl bg-blue-200 py-5 text-blue-600 hover:bg-blue-300 transition"
            >
              Reset Password
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default ForgotPasswordForm;
