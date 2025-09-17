;

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormControl,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Check } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

const formSchema = z.object({
  language: z.string().min(1, "Please select an option"),
});

const KnowMore = () => {
  const options = [
    "Would you like to make money from social media & brands?",
    "Are you interested in earning money by doing small tasks on social media?",
    "Which platforms are you currently active on?",
    "Would you like to connect your social platforms so we can show your earning potential?",
    "Connect your other platforms to increase your earning potential",
  ];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      language: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log("Selected Option:", data.language);
    navigate({ to: "/connect-store" });
  };

  const navigate = useNavigate();

  return (
    <div className="w-full text-black mx-auto  space-y-7">
      <h1 className="font-semibold text-3xl sm:text-4xl leading-relaxed text-center sm:text-left">
        Let’s Understand What You Would Like to Achieve With QLIQ
      </h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="language"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Select an Option</FormLabel>
                <FormControl>
                  <RadioGroup
                    value={field.value}
                    onValueChange={field.onChange}
                    className="flex flex-col gap-3 max-h-80 overflow-y-auto"
                  >
                    {options.map((option) => (
                      <label key={option} className="cursor-pointer w-full">
                        <div
                          className={`flex items-center  gap-3 border rounded-xl px-4 py-3 transition ${
                            field.value === option
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-300 bg-white hover:bg-gray-50"
                          }`}
                        >
                          <RadioGroupItem value={option} className="hidden" />
                          {field.value === option ? (
                            <Check className="min-w-5 h-5 sm:w-5 sm:h-5 sm:rounded-full rounded-xl p-1 bg-blue-500 stroke-white" />
                          ) : (
                            <div className="min-w-5 h-5 sm:w-5 sm:h-5 sm:rounded-full rounded-xl border border-gray-400 bg-white" />
                          )}

                          <span className="text-sm sm:text-base font-medium">
                            {option}
                          </span>
                        </div>
                      </label>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage className="text-red-500 mt-1" />
              </FormItem>
            )}
          />

          <div className="flex flex-col gap-4 sm:gap-6 ">
            <Button
              type="submit"
              className="w-full rounded-3xl py-5 bg-[#0082FF3D] text-[#0082FF] hover:bg-[#0082FF66] transition"
            >
              Next
            </Button>
            <Button
              type="submit"
              className="w-full rounded-3xl py-5 border border-[#0082FF] transition"
              onClick={() => navigate({ to: "/choose-language" })}
            >
             Back
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default KnowMore;
