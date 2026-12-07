"use client";

import { BellDot } from "lucide-react";
import type { PushSubscription as WebPushSubscription } from "web-push";
import { Button } from "@/components/ui/button";
import { sendTestNotification } from "./send-push-notification";

export function SendPushNotification() {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={async () => {
        const reg = await navigator.serviceWorker.ready;
        const subscription = await reg.pushManager.getSubscription();
        if (subscription) {
          await sendTestNotification(
            "Test",
            subscription.toJSON() as WebPushSubscription,
          );
        }
      }}
    >
      <BellDot />
      Send Test Notification
    </Button>
  );
}
