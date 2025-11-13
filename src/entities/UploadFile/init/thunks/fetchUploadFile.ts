import {createAsyncThunk} from "@reduxjs/toolkit";
import {commonActions} from "../../../Common/init/slice/commonSlice";
import {uploadFileActions} from "../slice/uploadFileSlice";
import {$authApi} from "../../../../shared/api/axiosConfig/axiosConfig";
import {filesActions} from "../../../File/init/slice/filesSlice";
import type {UploadFile} from "../types/uploadFileTypes.ts";
import type {ThunkConfig} from "../../../../app/providers/StoreProvider/config/StateSchema.ts";
import type {File} from '../../../File/init/types/FileTypes.ts'


export const fetchUploadFile = createAsyncThunk<File, { file: Blob, parentId: string | undefined | null }, ThunkConfig<string>>(
  'uploadFile/fetchUploadFile', async (requestData, thunkAPI) => {
    const {file, parentId} = requestData;
    const formData = new FormData();
    formData.append('file', file);

    if (parentId) {
      formData.append('parentId', parentId);
    }

    const uploadFileInstance: UploadFile = {name: file?.name, id: String(Math.random()), progress: 0, status: 'loading'}
    thunkAPI.dispatch(commonActions.setIsShowModal(true))
    thunkAPI.dispatch(uploadFileActions.addFileToUploadsList(uploadFileInstance))

    try {
      const response = await $authApi.post(`/files/upload-file`, formData, {
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
          const percentCompleted = Math.round( (progressEvent.loaded * 100) / progressEvent.total );
          console.log(1, percentCompleted)
          thunkAPI.dispatch(uploadFileActions.updateFile({...uploadFileInstance, progress: percentCompleted}))
          }
        }
      })

      thunkAPI.dispatch(filesActions.addFile(response.data))
      return uploadFileInstance.id;
    } catch (error) {
      return thunkAPI.rejectWithValue(uploadFileInstance.id);
    }
  },
)