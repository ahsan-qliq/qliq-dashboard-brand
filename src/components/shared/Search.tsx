import { Search } from "lucide-react";

// ui
import { Input } from "../ui/input";
import { useEffect, useRef, useState } from "react";
type SearchTProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  delay?:number
};

// export const SearchT = ({ onChange, placeholder, value }: SearchTProps) => {
//   return (
//     <div className="relative min-w-[200px] max-w-content order-last md:order-none w-full md:w-fit">
//       <Input
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder ?? "Search"}
//         className="bg-white rounded-full border border-gray-400 pl-4  h-10 pr-10"
//       />
//       <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-gray-200 p-2 rounded-full">
//         <Search size={14} color="black" />
//       </div>
//     </div>
//   );
// };
// SearchT.tsx
export const SearchT: React.FC<SearchTProps> = ({
  value,
  onChange,
  placeholder,
  delay = 500,
}) => {
  const [input, setInput] = useState(value);
  const isFirstRender = useRef(true);

  // Only update internal state if value prop actually changed
  useEffect(() => {
    if (value !== input) setInput(value);
  }, [value]);

  // Debounce
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const handler = setTimeout(() => {
      if (input !== value) onChange(input);
    }, delay);

    return () => clearTimeout(handler);
  }, [input, value, onChange, delay]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") e.preventDefault();
  };

  return (
    <div className="relative w-full md:w-fit">
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder ?? "Search"}
        className="bg-white rounded-md border border-gray-400 pl-4 h-10 pr-10"
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary/20 p-1.5 rounded-full">
        <Search size={14} className="text-primary" />
      </div>
    </div>
  );
};
