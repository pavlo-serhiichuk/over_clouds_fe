import s from "./FileList.module.scss";
import FileItem from "../FileItem/FileItem";
import {useSelector} from "react-redux";
import {getFiles} from "../../init/selectors/filesSelectors";
import * as Ci from "react-icons/ci";
const {CiFileOff} = Ci
const FileList = () => {
  const files = useSelector(getFiles);

  if (!files?.length) {
    return <div className={s.noData}>
      <h1>
      {CiFileOff({ size: 35 })}
      No files found
    </h1></div>;
  }

  return (
    <div className={s.grid}>
      {files.map((item, i) => <FileItem key={i} file={item} />)}
    </div>
  );
};

export default FileList;