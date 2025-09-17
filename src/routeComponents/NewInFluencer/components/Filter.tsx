import { SearchT } from "@/components/shared/Search";
import { Button } from "@/components/ui/button";
import { Funnel, Mail, RotateCcw } from "lucide-react";

export const Filter = () => {
  return (
    <div>
      <div className="flex justify-between items-center gap-4">
        <SearchT />
        <div className="bg-white p-3 rounded-full">
          <Funnel size={18} />
        </div>
        {/* <Button className="bg-white text-black border rounded-full">All</Button>
        <div className="flex border border-primary rounded-full p-1.5 h-9 w-9 items-center justify-center">
          <Mail color="black" size={16} />
        </div>
        <div className="flex border border-primary rounded-full p-1.5 h-9 w-9 items-center justify-center">
          <Mail color="bl ack" size={16} />
        </div>
        <div className="flex border border-primary rounded-full p-1.5 h-9 w-9 items-center justify-center">
          <Mail color="black" size={16} />
        </div>
        <div className="flex border border-primary rounded-full p-1.5 h-9 w-9 items-center justify-center">
          <Mail color="black" size={16} />
        </div>
        <div className="flex border border-primary rounded-full p-1.5 h-9 w-9 items-center justify-center">
          <Mail color="black" size={16} />
        </div>
        <Button className="h-9 w-9 rounded-full">
          <RotateCcw color="white" />
        </Button> */}
      </div>
    </div>
  );
};
