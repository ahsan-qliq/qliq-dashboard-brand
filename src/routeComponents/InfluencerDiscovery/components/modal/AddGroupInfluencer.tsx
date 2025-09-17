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
import { MultiSelect } from "@/components/shared/MultiSelect";

const formSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Content is too long"),
  influencer: z
    .array(z.string())
    .min(1, "At least one influencer is required")
    .max(5, "You can pick up to 5"),
});

type FormData = z.infer<typeof formSchema>;

export const AddGroupInfluencer = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: { title: "", influencer: [""] },
  });

  async function onSubmit(values: FormData) {
    // alert(values);
    console.log("Submitted:", values);
  }

  const options = [
    { label: "Apple", value: "apple" },
    { label: "Orange", value: "orange" },
    { label: "Banana", value: "banana", disabled: true },
  ];

  return (
    <Dialog >
      <DialogTrigger>
        {" "}
        <Button className="bg-white rounded-full border border-primary text-black w-full">
          Create New List
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white rounded-xl  max-w-sm md:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Influencer List</DialogTitle>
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
                  name="title"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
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
                  name="influencer"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Select Influencers</FormLabel>
                      <FormControl>
                        <MultiSelect
                          options={options}
                          value={field.value}
                          onValueChange={field.onChange}
                          defaultValue={[]}
                          placeholder="Pick fruits"
                          maxCount={2}
                          searchable
                          variant="default"
                          animation={0.3}
                          animationConfig={{
                            badgeAnimation: "bounce",
                            popoverAnimation: "fade",
                          }}
                          responsive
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
