import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import googleIcon from "@/assets/icons/google-icon.svg";
import instaIcon from "@/assets/icons/instagram-icon.svg";
import facebookIcon from "@/assets/icons/facebook-icon.svg";
import { Link } from "@tanstack/react-router";
import tiktokIcon from "@/assets/icons/tiktok-icon.svg";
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
import {
  loginSchema,
  type LoginFormValues,
} from "@/validation/validation.schema";
import { loginApi } from "@/api/services/auth.api";

const LoginForm = () => {
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues) {
    const res = await loginApi(values);

    localStorage.setItem("access_token", res.tokens.accessToken);
    localStorage.setItem("refresh_token", res.tokens.refreshToken);

    window.location.href = "/";
  }

  return (
    <div className="text-black w-full  mx-auto  space-y-5 sm:space-y-7">
      <div className="space-y-3 sm:space-y-5 text-center sm:text-left">
        <h1 className="font-semibold text-3xl sm:text-4xl">Welcome to QLIQ</h1>
        <p className="font-semibold text-sm sm:text-base ml-1">
          Vorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate libero et velit interdum, ac aliquet odio mattis. Class
          aptent taciti sociosqu ad litora torquent per conubia nostra, per
          inceptos himenaeos.
        </p>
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
                <FormLabel>Email</FormLabel>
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
          <div>
            <div className="flex items-center justify-between mb-2">
              <FormLabel>Password</FormLabel>
              <button
                type="button"
                className="text-sm text-gray-500 hover:underline"
                onClick={() => console.log("Forgot password clicked")}
              >
                Forgot password?
              </button>
            </div>

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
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
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/sign-up" className="w-full">
              <Button
                type="button"
                className="w-full rounded-3xl border py-5  bg-white  border-blue-500 text-blue-500 hover:bg-blue-50 transition"
              >
                Create Account
              </Button>
            </Link>
            <Button
              type="submit"
              className="w-full rounded-3xl bg-blue-200 py-5  text-blue-600 hover:bg-blue-300 transition"
            >
              Login
            </Button>
          </div>
        </form>
      </Form>

      {/* Divider */}
      <div className="flex items-center space-x-2 my-6 max-w-md mx-auto">
        <hr className="flex-1 border-gray-300" />
        <span className="text-sm text-gray-500 whitespace-nowrap">or</span>
        <hr className="flex-1 border-gray-300" />
      </div>

      {/* Social Login */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
        {[googleIcon, facebookIcon, tiktokIcon, instaIcon].map((icon, idx) => (
          <div
            key={idx}
            className="py-3  bg-[#F5F5F5] px-6 rounded-3xl  flex items-center justify-center hover:bg-gray-100 transition"
          >
            <img
              src={icon}
              alt="social login"
              className="w-5 h-5 sm:w-6 sm:h-6"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoginForm;
