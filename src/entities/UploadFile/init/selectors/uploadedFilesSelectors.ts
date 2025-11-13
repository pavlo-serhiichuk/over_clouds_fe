import type {StateSchema} from "../../../../app/providers/StoreProvider/config/StateSchema.ts";

export const getUploadedFiles = (state: StateSchema) => state.uploadedFiles?.uploadedFiles || []