import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";

const AssistantScreen = () => {
  const [, setPermissionGranted] = useState(false);
  const navigate = useNavigate();


  const handleAllow = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setPermissionGranted(true);

      // toast({
      //   title: "Success",
      //   description: "Microphone access granted!",
      //   variant: "default",
      // });
      setTimeout(() => {
        navigate({ to: "/choose-language" });
      }, 1500);
    } catch {
      setPermissionGranted(false);
      // toast({
      //   title: "Error",
      //   description:
      //     "Microphone access denied. Please allow access to continue.",
      //   variant: "destructive",
      // });
    }
  };

  return (
    <div className="text-black w-full mx-auto">

      <div className="space-y-4 ">
        <h1 className="font-semibold text-2xl sm:text-3xl lg:text-4xl">
          Set Your Own Virtual AI Voice Assistant
        </h1>
        <p className="text-sm sm:text-base font-semibold text-gray-600">
          Allow microphone access so that I can help you shop by just voice.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:gap-6 mt-7">
        <Button
          type="button"
          className="w-full rounded-3xl py-5 bg-[#0082FF3D] text-[#0082FF] hover:bg-[#0082FF66] transition"
          onClick={handleAllow}
        >
          Allow
        </Button>

        <div className="flex flex-row gap-4">
          <Button
            type="button"
            className="w-full rounded-3xl border py-5 border-blue-500 text-blue-500 hover:bg-blue-50 transition"
            onClick={() => navigate({ to: "/claim-profile" })}
          >
            Back
          </Button>
          <Button
            type="button"
            className="w-full rounded-3xl border py-5 border-blue-500 text-blue-500 hover:bg-blue-50 transition"
            onClick={() => navigate({ to: "/choose-language" })}
          >
            Skip
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AssistantScreen;
