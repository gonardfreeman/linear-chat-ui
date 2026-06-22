import { z } from "zod";

export const PageInfoSchema = z.object({
  totalCount: z.number().positive(),
  totalPages: z.number().positive(),
  currentPage: z.number().positive(),
  pageSize: z.number().positive(),
});

export const DocumentSchema = z.object({
  id: z.uuid(),
  source: z.string(),
});

export const GetDocumentResponseSchema = z.object({
  pageInfo: PageInfoSchema,
  results: z.array(DocumentSchema),
});

export type Document = z.infer<typeof DocumentSchema>;
export type PageInfo = z.infer<typeof PageInfoSchema>;
export type DocumentResponse = z.infer<typeof GetDocumentResponseSchema>;
