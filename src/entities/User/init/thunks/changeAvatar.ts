import {createAsyncThunk} from "@reduxjs/toolkit";
import {$authApi} from "../../../../shared/api/axiosConfig/axiosConfig";
import {type ThunkConfig} from "../../../../app/providers/StoreProvider/config/StateSchema";
import {AxiosError} from "axios";

export const changeAvatar = createAsyncThunk<string, any, ThunkConfig<string>>(
  'user/changeAvatar', async (file, thunkAPI) => {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await $authApi.post(`/files/avatar`, formData)
      console.log('response.data', response.data)
      return response.data.avatar;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>
      const message = axiosError.response?.data?.message ?? 'Unknown error'
      return thunkAPI.rejectWithValue(message)
    }
  },
)