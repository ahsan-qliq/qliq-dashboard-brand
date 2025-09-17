import { useEffect } from "react";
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

const formSchema = z.object({
  totalAmount: z.number().positive("Amount must be positive"),
  perPerson: z
    .number()
    .positive()

    .optional(),
  benefits: z.number().positive().optional(),
});

type FormData = z.infer<typeof formSchema>;

export const SendQoyn = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    // defaultValues: { totalAmount: number, influencer: [""] },
  });
  const numberOfPersons = 10; // this can also come from a state/prop

  // 👀 Watch totalAmount
  const totalAmount = form.watch("totalAmount");

  // ⚡ Update dependent fields when totalAmount changes
  useEffect(() => {
    if (!totalAmount || isNaN(totalAmount)) return;
    form.setValue("perPerson", totalAmount / numberOfPersons);
    form.setValue("benefits", numberOfPersons);
  }, [totalAmount, numberOfPersons, form]);
  async function onSubmit(values: FormData) {
    // alert(values);
    console.log("Submitted:", values);
  }

  return (
    <Dialog>
      <DialogTrigger>
        {" "}
        <Button className="text-black bg-white border border-primary rounded-full flex gap-2 w-full lg:w-fit">
          <img src={"/assets/images/qoyn.svg"} alt="qoyn" />
          Send Qoyn
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white rounded-xl  max-w-sm md:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">
            Send<span className="text-primary text-3xl"> Qoyn's </span>to Your
            Subscribers
          </DialogTitle>
          <DialogDescription className="pt-6">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6 "
                noValidate
              >
                {/* Email Field */}
                <FormField
                  control={form.control}
                  name="totalAmount"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Total Amount</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(e.target.valueAsNumber)
                          }
                          className="h-10 rounded-xl"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="perPerson"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Per Person</FormLabel>
                      <FormControl>
                        <Input
                          disabled={true}
                          type="number"
                          placeholder="you@example.com"
                          {...field}
                          className="h-10 rounded-xl"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="benefits"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel> Total Benefited Person </FormLabel>
                      <FormControl>
                        <Input
                          disabled={true}
                          type="number"
                          placeholder="you@example.com"
                          {...field}
                          className="h-10 rounded-xl"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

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
