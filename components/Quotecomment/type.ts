import { commentSchema } from "@/utils/validation/commentValidationSchema";
import type z from "zod";

export type TSCommentSchema =z.infer<typeof commentSchema>