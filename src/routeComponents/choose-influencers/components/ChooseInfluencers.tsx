import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormControl,
} from '@/components/ui/form';
import { Check, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import dummmyInfluencer from '@/assets/images/dummyImg.jpg';
import { useNavigate } from '@tanstack/react-router';
import type { Influencer } from '@/types/influencer';
const formSchema = z.object({
  influencers: z
    .array(z.string())
    .min(1, 'Please select at least one influencer'),
});

const InfluencerSelector = ({ influencers }: { influencers: Influencer[] }) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      influencers: [],
    },
  });

  const navigate = useNavigate();
  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log('Selected Influencers:', data.influencers);
    navigate({ to: '/invite-friends' });
  };

  return (
    <div className="w-full text-black">
      <h1 className="font-semibold text-3xl sm:text-4xl">
        Choose Your Influencers
      </h1>

      <div className="relative w-full mt-7">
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
            name="influencers"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Influencers</FormLabel>
                <div className="min-h-[1.25rem]">
                  <FormMessage className="text-red-500 mt-1" />
                </div>
                <FormControl>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-80 overflow-y-auto">
                    {  influencers.map((inf) => {
                      const isSelected = field.value.includes(inf.name);
                      return (
                        <label key={inf.name} className="cursor-pointer w-full">
                          <div
                            className={`flex items-center justify-between border rounded-xl px-4 py-3 transition ${
                              isSelected
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-300 bg-white hover:bg-gray-50'
                            }`}
                            onClick={() => {
                              if (isSelected) {
                                field.onChange(
                                  field.value.filter(
                                    (i: string) => i !== inf.name
                                  )
                                );
                              } else {
                                field.onChange([...field.value, inf.name]);
                              }
                            }}
                          >
                            <img
                              src={dummmyInfluencer}
                              alt={inf.name}
                              className="w-10 h-10 rounded-full"
                            />
                            <div className="flex flex-col ml-3 flex-1 space-y-1">
                              <span className="font-medium">{inf.name}</span>
                              <div className="flex text-xs font-semibold gap-2">
                                <span>{inf.followers}</span>
                                <span>{inf.subscribers}</span>
                              </div>
                            </div>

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
                onClick={() => navigate({ to: '/choose-category' })}
              >
                Back
              </Button>
              <Button
                type="button"
                className="w-full rounded-3xl border py-5 border-blue-500 text-blue-500 hover:bg-blue-50 transition"
                onClick={() => navigate({ to: '/invite-friends' })}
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

export default InfluencerSelector;
