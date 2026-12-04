import { CollectionConfig } from "payload";
import { canEditContent } from "./Users";

export const Directors: CollectionConfig = {
  slug: "directors",
  admin: {
    useAsTitle: "title",
  },
  access: {
    create: canEditContent,
    update: canEditContent,
    delete: canEditContent,
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: "Name",
      required: true,
    },
  ],
};
