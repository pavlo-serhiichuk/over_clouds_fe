import {createAsyncThunk} from "@reduxjs/toolkit";
import {$authApi} from "../../../../shared/api/axiosConfig/axiosConfig";
import {type ThunkConfig} from "../../../../app/providers/StoreProvider/config/StateSchema";
import {type File} from '../types/FileTypes'
import {getCurrentFolderId} from "../selectors/filesSelectors";
import {AxiosError} from "axios";

export const fetchCreateDir = createAsyncThunk<File, string, ThunkConfig<string>>(
  'files/fetchCreateDir', async (name, thunkAPI) => {
    try {
      const currentFolderId = getCurrentFolderId(thunkAPI.getState())
      const response = await $authApi.post(`/files/create-dir`, {
        name,
        type: 'dir',
        parentId: currentFolderId
      })

      return response.data;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>
      const message = axiosError.response?.data?.message ?? 'Unknown error'
      return thunkAPI.rejectWithValue(message)
    }
  },
)