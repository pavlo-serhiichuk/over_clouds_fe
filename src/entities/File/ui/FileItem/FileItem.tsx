import type {File} from '../../init/types/FileTypes'
import s from "./FileItem.module.scss";
import * as FiIcons from 'react-icons/fi'
import * as Fa6Icons from 'react-icons/fa6'
import {useNavigate} from "react-router";
import {useSelector} from "react-redux";
import {getFoldersHistory} from "../../init/selectors/filesSelectors";
import {useAppDispatch} from "../../../../shared/hooks/useAppDispatch";
import {filesActions} from "../../init/slice/filesSlice";
import {fetchFiles} from "../../init/thunks/fetchFiles";
import {deleteFileById} from "../../init/thunks/deleteFileById";
import {downloadFile} from "../../init/thunks/downloadFile";
import sizeFormat from "../../../../shared/formaters/textFormaters/sizeFormat";
import fileNameFormat from "../../../../shared/formaters/textFormaters/fileNameFormat";
// import {useTranslation} from "react-i18next";

const {FiTrash2} = FiIcons
const {FaDownload} = Fa6Icons

interface FileItemProps {
  file: File
}

const FileItem = (props: FileItemProps) => {
  const {file} = props
  const navigate = useNavigate()
  const folderHistory = useSelector(getFoldersHistory)
  const dispatch = useAppDispatch()
  // const {t} = useTranslation()

  const handleDelete = (e: any) => {
    e.stopPropagation()
    if (file?._id) {
      dispatch(deleteFileById(file?._id))
    }
  }

  const onDownloadFile = () => {
    console.log('here')
    dispatch(downloadFile(file))
  }

  const onOpenFile = () => {
    if (file.type === 'dir') {
      navigate(`/cloud/${folderHistory?.join('/')}/${file._id}`)
      dispatch(filesActions.addToFoldersHistory(file._id))
      dispatch(filesActions.setCurrentFolderId(file._id))
      dispatch(fetchFiles())
    }
  }

  const onDoubleClick = () => {
    if (window.innerWidth > 900) {
      onOpenFile()
    }
  }

  const onClick = (e: any) => {
    console.log('onClick')
    e.stopPropagation()
    e.preventDefault();
    if (window.innerWidth < 900) {
      onOpenFile()
    }
  }

  return (
    <div className={s.FileItem} onClick={onClick} onDoubleClick={onDoubleClick}>
      <div key={file._id} className={s.item}>
        <div className={s.itemContent}>
          <div className={s.icon}>{file.type === 'dir' ? '📁' : '📄'}</div>
          <div className={s.name}>{fileNameFormat(file?.name)}</div>
          {file.size ? <div className={s.size}>{sizeFormat(file.size)}</div>: <div className={s.size}>{'Empty'}</div>}
        </div>
        <div className={s.controlFileBtns}>
          <button className={s.deleteBtn} onClick={handleDelete}>
            {FiTrash2({})}
          </button>
          {file.type !== 'dir' && <button className={s.uploadBtn} onClick={onDownloadFile}>
            {FaDownload({})}
          </button>}
        </div>
      </div>
    </div>

  );
};

export default FileItem;