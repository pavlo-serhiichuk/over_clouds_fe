import {type StateSchema} from "../../../../app/providers/StoreProvider/config/StateSchema";

export const getIsShowModal = (state: StateSchema) => state.common?.isShowModal || false