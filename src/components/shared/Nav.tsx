import { menus } from "@/lib/helper";
import { Link } from "@tanstack/react-router";

export const Nav = () => {
  return (
    <section className="hidden mx-auto py-3  md:flex">
      <div className="mx-auto flex items-center justify-between gap-x-3  gap-y-5 md:flex-wrap p-0 md:px-8">
        {menus.map(({ label, path }) => (
          <Link
            to={path}
            key={path}
            activeOptions={{ exact: true }}
            activeProps={{
              className:
                "px-4 py-1.5 text-primary font-base bg-white rounded-full",
            }}
            inactiveProps={{
              className:
                "text-black/60 px-4 rounded-full hover:text-black hover:bg-gray-100",
            }}
            className="text-base font-medium"
          >
            {label}
          </Link>
        ))}
      </div>
    </section>
  );
};
