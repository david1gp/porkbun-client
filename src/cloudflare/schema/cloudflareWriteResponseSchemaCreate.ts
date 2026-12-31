import * as a from "valibot"

export function cloudflareWriteResponseSchemaCreate<T extends a.ObjectEntries>(entries: T) {
  return a.union([
    a.looseObject({ ...entries, dryRun: a.optional(a.literal(false)) }),
    a.looseObject({
      ...entries,
      dryRun: a.literal(true),
      wouldSucceed: a.optional(a.boolean()),
    }),
  ])
}
