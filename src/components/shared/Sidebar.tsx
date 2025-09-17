import { Mail, Menu } from "lucide-react";
import { Link } from "@tanstack/react-router";

// ui
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// helper
import { menus } from "@/lib/helper";

export const Sidebar = () => {
  return (
    <Sheet>
      <SheetTrigger>
        {" "}
        <Menu />
      </SheetTrigger>
      <SheetContent className="bg-white">
        <SheetHeader className="pt-4">
          <SheetTitle>
            <img src="/assets/images/logo.svg" />
          </SheetTitle>
          <SheetDescription className="text-left flex flex-col space-y-6 pt-4">
            {menus.map(({ label, path }) => (
              <Link
                to={path}
                key={path}
                activeOptions={{ exact: true }}
                activeProps={{
                  className:
                    "px-4 py-2 text-white font-bold bg-primary-foreground rounded-full",
                }}
              >
                {label}
              </Link>
            ))}
            <div className="flex gap-4 pt-3">
              <div className="flex border border-primary rounded-full p-1.5 h-9 w-9 items-center justify-center">
                <Mail color="black" size={16} />
              </div>
              <div className="flex border border-primary rounded-full p-1.5 h-9 w-9 items-center justify-center">
                <Mail color="black" size={16} />
              </div>
              <div className="flex border border-primary rounded-full p-1.5 h-9 w-9 items-center justify-center">
                <Mail color="black" size={16} />
              </div>
            </div>
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
};
