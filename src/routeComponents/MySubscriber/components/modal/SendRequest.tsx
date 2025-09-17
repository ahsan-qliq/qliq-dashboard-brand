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
  subject: z.string(),
  description: z.string(),
});

type FormData = z.infer<typeof formSchema>;

export const SendRequest = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
  });

  async function onSubmit(values: FormData) {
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
            Send<span className="text-primary text-3xl"> Message's </span>to Your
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
                  name="subject"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Subject</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Subject"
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
                  name="description"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Description"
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
                    {form.formState.isSubmitting ? "Saving..." : "Send"}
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
