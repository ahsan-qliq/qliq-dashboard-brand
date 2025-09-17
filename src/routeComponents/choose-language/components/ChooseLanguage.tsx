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
import { Check, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "@tanstack/react-router";
import type { Language } from "@/types/onboarding"; 

// ✅ validation expects array of IDs (strings)
const LanguageformSchema = z.object({
  languages: z.array(z.string()).min(1, "Please select at least one language"),
});

const LanguageSelector = ({ languages }: { languages: Language[] }) => {
  const form = useForm<z.infer<typeof LanguageformSchema>>({
    resolver: zodResolver(LanguageformSchema),
    defaultValues: { languages: [] },
  });

  const navigate = useNavigate();

  const onSubmit = (data: z.infer<typeof LanguageformSchema>) => {
    console.log("Selected language IDs:", data.languages);
    navigate({ to: "/know-more" });
  };

  return (
    <div className="w-full text-black space-y-4">
      <h1 className="font-semibold text-3xl sm:text-4xl">
        Choose Your Languages
      </h1>

      <div className="relative w-full">
        <Input
          type="text"
          placeholder="Search..."
          className="w-full rounded-2xl font-semibold placeholder:text-[#00000066] pr-12 bg-[#F5F5F5] border-none py-5 px-4"
        />
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black" />
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="languages"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Languages</FormLabel>
                <div className="min-h-[1.2rem]">
                  <FormMessage className="text-red-500 mt-1" />
                </div>
                <FormControl>
                  <div className="flex flex-col gap-3 max-h-80 overflow-y-auto">
                    {languages.map((lang) => {
                      const isSelected = field.value.includes(lang._id);
                      return (
                        <label key={lang._id} className="cursor-pointer w-full">
                          <div
                            className={`flex justify-between items-center border rounded-xl px-4 py-3 transition ${
                              isSelected
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-300 bg-white hover:bg-gray-50"
                            }`}
                            onClick={() => {
                              if (isSelected) {
                                field.onChange(
                                  field.value.filter((id: string) => id !== lang._id)
                                );
                              } else {
                                field.onChange([...field.value, lang._id]);
                              }
                            }}
                          >
                            <span className="font-medium">{lang.name}</span>
                            {isSelected ? (
                              <Check className="w-5 h-5 p-1 rounded-full bg-blue-500 stroke-white" />
                            ) : (
                              <div className="w-5 h-5 border border-gray-400 rounded-full bg-white" />
                            )}
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </FormControl>
              </FormItem>
            )}
          />

          <div className="flex flex-col gap-4 sm:gap-6 mt-7">
            <Button
              type="submit"
              className="w-full rounded-3xl py-5 bg-[#0082FF3D] text-[#0082FF] hover:bg-[#0082FF66] transition"
            >
              Next
            </Button>

            <div className="flex flex-row gap-4">
              <Button
                type="button"
                className="w-full rounded-3xl border py-5 border-blue-500 text-blue-500 hover:bg-blue-50 transition"
                onClick={() => navigate({ to: "/virtual-assitance" })}
              >
                Back
              </Button>
              <Button
                type="button"
                className="w-full rounded-3xl border py-5 border-blue-500 text-blue-500 hover:bg-blue-50 transition"
                onClick={() => navigate({ to: "/know-more" })}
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

export default LanguageSelector;
