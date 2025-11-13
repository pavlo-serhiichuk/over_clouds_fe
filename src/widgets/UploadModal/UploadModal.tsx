import React from 'react';
import Modal from "../../shared/ui/Modal/ui/Modal";
import {useDispatch, useSelector} from "react-redux";
import {getIsShowModal} from "../../entities/Common/init/selectors/commonSelectors";
import {commonActions} from "../../entities/Common/init/slice/commonSlice";
import {getUploadedFiles} from "../../entities/UploadFile/init/selectors/uploadedFilesSelectors";
import {UploadFile} from "../../entities/UploadFile/init/types/uploadFileTypes";
import s from './UploadModal.module.scss'
import * as Io from "react-icons/io";
import * as Fa6 from "react-icons/fa6";
import {uploadFileActions} from "../../entities/UploadFile/init/slice/uploadFileSlice";
const {IoMdClose} = Io
const {FaCircleCheck, FaFaceSadTear} = Fa6

const UploadModal = () => {
  const dispatch = useDispatch();
  const isOpenModal = useSelector(getIsShowModal)
  const uploadedFiles = useSelector(getUploadedFiles)
  const onCloseModal = () => {
    dispatch(commonActions.setIsShowModal(false))
  }

  const renderUploadFile = (file: UploadFile) => {
    const done = file.status === 'done' ? FaCircleCheck({ color: 'green'}): null
    const error = file.status === 'error' ? FaFaceSadTear({color: 'red'}): null
    const progressStyle = {width: `${file.progress}%`, backgroundColor: file.status === 'error' ? 'red': '#18b9ca'}

    const onDeleteFromList = () => {
      dispatch(uploadFileActions.removeFromUploadesList(file.id))
      console.log('uploadedFiles', uploadedFiles.length)
      if (uploadedFiles.length === 1) {
        dispatch(commonActions.setIsShowModal(false))
      }
    }

    return (
      <div key={file.id} className={s.fileWrapper}>
        <div>
          <div className={s.fileName}>
          <span>
            {done}
            {error} &nbsp;
            {file.name}
          </span>
            <span onClick={onDeleteFromList}>{IoMdClose({})}</span>
          </div>
          <div className={s.loadingBar}>
            <div className={s.progress} style={progressStyle}/>
            <div className={s.progressResult}>{file.status === 'error' ? 'Failed': `${file.progress}%`}</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <Modal isOpen={isOpenModal} onClose={onCloseModal} position={'bottomLeft'} title={"Uploads"}>
      <div className={s.list}>
      {uploadedFiles.map(renderUploadFile)}
      </div>
    </Modal>
  );
};

export default UploadModal;