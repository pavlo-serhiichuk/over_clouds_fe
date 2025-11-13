import {createAsyncThunk} from "@reduxjs/toolkit";
import {$authApi} from "../../../../shared/api/axiosConfig/axiosConfig";
import {type ThunkConfig} from "../../../../app/providers/StoreProvider/config/StateSchema";
import {type File} from '../types/FileTypes'
import {AxiosError} from "axios";

export const searchFiles = createAsyncThunk<File[], string, ThunkConfig<string>>(
  'files/searchFiles', async (searchValue, thunkAPI) => {
    try {
      const response = await $authApi.get(`/files/search`, {params: {q: searchValue}})

      return response.data;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>
      const message = axiosError.response?.data?.message ?? 'Unknown error'
      return thunkAPI.rejectWithValue(message)
    }
  },
)