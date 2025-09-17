import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Option = {
  label: string;
  value: string;
};

interface CustomSelectProps {
  placeholder: string;
  options: Option[];
  onChange?: (value: string) => void;
}

export function CustomSelect({
  placeholder,
  options,
  onChange,
}: CustomSelectProps) {
  return (
    <Select onValueChange={onChange}>
      <SelectTrigger className="border border-gray-400 w-full h-10">
        <div className="flex items-center gap-2">
          <SelectValue placeholder={placeholder}/>
        </div>
      </SelectTrigger>
      <SelectContent className="w-full border border-gray-400 md:w-fit bg-white">
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value} >
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
