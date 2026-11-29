import type { CollectionConfig } from "payload";
import { admins } from "./access/admins";
import { adminOrSelf } from "./users/index";
export const NotificationRegistrations: CollectionConfig = {
  slug: "notification-registrations",
  admin: {
    useAsTitle: "endpoint",
    group: "Admin",
  },
  access: {
    admin: admins,
    create: adminOrSelf,
    read: adminOrSelf,
    update: adminOrSelf,
    delete: adminOrSelf,
  },
  fields: [
    {
      name: "endpoint", // endpoint is unique
      type: "text",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "registration",
      type: "json",
      required: true,
      admin: { readOnly: true },
    },
    {
      name: "user",
      type: "relationship",
      relationTo: "users",
      required: true,
      index: true,
    },
  ],
  lockDocuments: false,
  disableDuplicate: true,
};
