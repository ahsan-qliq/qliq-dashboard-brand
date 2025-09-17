import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";

type FileUploadProps = {
  onChange: (file: File | null) => void;
  label?: string;
};

export function FileUpload({ onChange }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    onChange(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
    onChange(null);
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center justify-center border border-dashed border-gray-400 rounded-xl p-4 cursor-pointer hover:bg-muted/50 transition">
        <input
          type="file"
          // accept=".pdf"
          className="hidden"
          onChange={handleFileChange}
        />
        <span className="text-sm text-gray-600">
          {file ? `Selected: ${file.name}` : `Click to upload or drag & drop`}
        </span>
      </label>

      {file && (
        <div className="flex items-center justify-between rounded-md border p-2 text-sm">
          <span className="truncate">{file.name}</span>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full border"
            onClick={removeFile}
          >
            <Trash size={14} className="text-red-500" />
          </Button>
        </div>
      )}
    </div>
  );
}
