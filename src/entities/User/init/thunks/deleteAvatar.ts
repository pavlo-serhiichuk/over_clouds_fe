import {createAsyncThunk} from "@reduxjs/toolkit";
import {$authApi} from "../../../../shared/api/axiosConfig/axiosConfig";
import {type ThunkConfig} from "../../../../app/providers/StoreProvider/config/StateSchema";
import {AxiosError} from "axios";

export const deleteAvatar = createAsyncThunk<void, void, ThunkConfig<string>>(
  'user/deleteAvatar', async (_, thunkAPI) => {
    try {
      await $authApi.delete(`/files/avatar`)
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>
      const message = axiosError.response?.data?.message ?? 'Unknown error'
      return thunkAPI.rejectWithValue(message)
    }
  },
)