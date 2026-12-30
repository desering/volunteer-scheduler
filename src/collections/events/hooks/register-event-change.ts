import type { CollectionBeforeChangeHook } from "payload";

export const registerEventChange: CollectionBeforeChangeHook = async ({
  data, // Partial<T> — changed fields only
  originalDoc, // Full doc before changes (defined on update)
  operation, // 'create' | 'update'
}) => {
  console.log("Testing changes listener");
  // Need the id? Don't expect it in `data`.
  const id = operation === "update" ? originalDoc.id : undefined;

  // Example: enforce that title cannot be cleared on update
  if (operation === "update" && "title" in (data ?? {}) && !data.title) {
    throw new Error(`Document ${id} must have a title`);
  }

  console.log(data);
  return data;
};
