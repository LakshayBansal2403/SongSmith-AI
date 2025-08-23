"use client";

import { authClient } from "~/lib/auth-client";
import { Button } from "../ui/button";

export default function Upgrade() {
  const upgrade = async () => {
    await authClient.checkout({
      products: [
        "32cbe7e5-776c-495b-89e1-a2c51cbd67cd",
        "02bef025-08c4-430e-abfb-6a553f3d884a",
        "e6d02a36-53af-4af7-b9cb-2090ad6b5437",
      ],
    });
  };
  return (
    <Button
      variant="outline"
      size="sm"
      className="ml-2 cursor-pointer text-orange-400"
      onClick={upgrade}
    >
      Upgrade
    </Button>
  );
}
