import {createSlice} from '@reduxjs/toolkit'
import {type CommonSchema} from "../types/commonTypes";

const initialState: CommonSchema = {}

export const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    setIsShowModal: (state, action) => {
      state.isShowModal = action.payload
    },
    setSearchFileValue: (state, action) => {
      state.searchFileValue = action.payload
    }
  }
})

export const {reducer: commonReducer, actions: commonActions} = commonSlice