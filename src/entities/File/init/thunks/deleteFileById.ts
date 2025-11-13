import {createAsyncThunk} from "@reduxjs/toolkit";
import {$authApi} from "../../../../shared/api/axiosConfig/axiosConfig";
import {type ThunkConfig} from "../../../../app/providers/StoreProvider/config/StateSchema";
import {AxiosError} from "axios";

export const deleteFileById = createAsyncThunk<string, string, ThunkConfig<string>>(
  'files/deleteFileById', async (fileId, thunkAPI) => {
    try {
      await $authApi.delete(`/files/delete-file`, {
        params: {
          id: fileId
        }
      })

      return fileId;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>
      const message = axiosError.response?.data?.message ?? 'Unknown error'
      return thunkAPI.rejectWithValue(message)
    }
  },
)