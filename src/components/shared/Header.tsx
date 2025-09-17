// ui
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sidebar } from "@/components/shared/Sidebar";
import { Nav } from "./Nav";
import { BellDot, Settings } from "lucide-react";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

export const Header = () => {
  return (
    <header className="p-4">
      <div className="flex items-center justify-between gap-4 ">
        <div className="flex items-center gap-2">
          <div className="flex md:hidden">
            <Sidebar />
          </div>

          <img alt="logo" src="/assets/images/logo.svg" />
        </div>
        <div className="bg-white rounded-full px-4">
          <Nav />
        </div>
        <div className="flex items-center gap-2 ">
          <div className="bg-white rounded-full p-3">
            <Settings size={18} />
          </div>
          <div className="bg-white rounded-full p-3">
            <BellDot size={18} />
          </div>
          <Avatar className="rounded-full">
            <AvatarImage
              src="https://github.com/evilrabbit.png"
              alt="@evilrabbit"
            />
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
};
