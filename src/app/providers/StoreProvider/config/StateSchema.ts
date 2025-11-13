import type {UserSchema} from "../../../../entities/User/init/types/UserTypes.ts";
import type {FilesSchema} from "../../../../entities/File/init/types/FileTypes.ts";
import type {CommonSchema} from "../../../../entities/Common/init/types/commonTypes.ts";
import type {UploadFileSchema} from "../../../../entities/UploadFile/init/types/uploadFileTypes.ts";

export interface StateSchema {
  user: UserSchema
  files: FilesSchema
  common: CommonSchema
  uploadedFiles: UploadFileSchema
}

export interface ThunkConfig<T> {
  rejectValue: T
  state: StateSchema
}