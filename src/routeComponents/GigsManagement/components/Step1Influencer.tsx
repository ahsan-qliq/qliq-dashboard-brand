import { useNavigate, useSearch } from "@tanstack/react-router";
// ui
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SheetFooter, SheetClose } from "@/components/ui/sheet";

// helper
import { colors } from "@/lib/helper";

interface Step1InfluencerProps {
  influencers: {
    data: {
      _id: string;
      name: string;
      followers: string;
      avatar: string;
    };
  }[];
  selected: string[];
  toggleInfluencer: (id: number) => void;
  onNext: () => void;
}

export function Step1Influencer({ influencers, onNext }: Step1InfluencerProps) {
  const navigate = useNavigate();
  const search = useSearch({ from: "/_protected/gigs-management" }) as {
    influencers: string[] | undefined;
  };
  const current = search.influencers ?? [];

  console.log(current, "current influencers from search");

  const toggleInfluencer = (id: string) => {
    let updated: string[];
    if (current.includes(id)) {
      updated = current.filter((x: string) => x !== id);
    } else {
      updated = [...current, id];
    }

    navigate({
      to: "/gigs-management",
      search: {
        influencers: updated,
      },
    });
  };
  const isNextDisabled = current.length === 0;
  console.log(influencers, "step 1 influencer")

  return (
    // <div className="space-y-4 mt-4 p-6">
    //   <Input
    //     placeholder="Search influencers..."
    //     className="h-10 border-[#C5C5C5] rounded-md placeholder:text-black/70"
    //   />

    //   <div className="space-y-3 h-96 overflow-y-auto">
    //     {influencers.map((inf) => {
    //       const index = inf?.name ? inf.name.charCodeAt(0) % colors.length : 0;
    //       const bgColor = colors[index];
    //       return (
    //         <div
    //           key={inf._id}
    //           className="flex items-center justify-between rounded-lg border p-3"
    //         >
    //           <div className="flex items-center gap-3">
    //             <Avatar>
    //               <AvatarImage src={inf.avatar} alt={inf.name} />
    //               <AvatarFallback
    //                 className={` text-white capitalize ${bgColor}`}
    //               >
    //                 {inf?.name?.charAt(0)}
    //               </AvatarFallback>
    //             </Avatar>
    //             <div>
    //               <p className="font-medium">{inf.name}</p>
    //               <p className="text-sm text-muted-foreground">
    //                 {"50K"} followers
    //               </p>
    //             </div>
    //           </div>
    //           <Checkbox
    //             className="bg-white"
    //             // onClick={() => console.log(inf._id)}
    //             //   checked={selected.includes(String(inf.id))}
    //             checked={current.includes(inf._id)}
    //             onCheckedChange={() => toggleInfluencer(inf._id)}
    //           />
    //         </div>
    //       );
    //     })}
    //   </div>

    //   <SheetFooter className="flex justify-between mt-6">
    //     <SheetClose>
    //       <Button variant="outline">Cancel</Button>
    //     </SheetClose>
    //     <Button variant={"default"} onClick={onNext} disabled={isNextDisabled}>
    //       Next: Campaign Details
    //     </Button>
    //   </SheetFooter>
    // </div>
    <div className="flex flex-col h-[calc(100vh-7rem)] p-6 space-y-4">
      <Input
        placeholder="Search influencers..."
        className="h-10 border-[#C5C5C5] rounded-md placeholder:text-black/70"
      />

      {/* Scrollable list */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {influencers?.data?.map((inf) => {
          const index = inf?.name ? inf.name.charCodeAt(0) % colors.length : 0;
          const bgColor = colors[index];
          return (
            <div
              key={inf._id}
              className="flex items-center justify-between rounded-lg border p-3"
            >
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={inf.avatar} alt={inf.name} />
                  <AvatarFallback
                    className={`text-white capitalize ${bgColor}`}
                  >
                    {inf?.name?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{inf.name}</p>
                  <p className="text-sm text-muted-foreground">50K followers</p>
                </div>
              </div>
              <Checkbox
                className="bg-white"
                checked={current.includes(inf.authUserId)}
                onCheckedChange={() => toggleInfluencer(inf.authUserId)}
              />
            </div>
          );
        })}
      </div>

      {/* Sticky footer */}
      <SheetFooter className="flex justify-between mt-4">
        <SheetClose>
          <Button variant="outline">Cancel</Button>
        </SheetClose>
        <Button variant={"default"} onClick={onNext} disabled={isNextDisabled}>
          Next: Campaign Details
        </Button>
      </SheetFooter>
    </div>
  );
}
