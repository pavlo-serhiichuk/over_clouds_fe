import React from 'react';
import s from './Modal.module.scss'
import * as Io from "react-icons/io";
import {cls} from "../../../lib/cls/cls";

const {IoMdClose} = Io

interface ModalProps {
  isOpen: boolean;
  title?: string
  position?: 'center' | 'bottomLeft'
  children: React.ReactNode
  onClose?: () => void
}

const Modal = (props: ModalProps) => {
  const {
    isOpen,
    position = 'center',
    children,
    title = 'Modal',
    onClose,
  } = props

  const handleClose = () => {
    onClose?.()
  }

  if (!isOpen) return null;

  return (
    <div className={cls(s.Modal, {}, [s[position]])}>
      <div className={s.header}>
        <div className={s.title}>{title}</div>
        <button onClick={handleClose}>{IoMdClose({})}</button>
      </div>
      <div>
        {children}
      </div>
    </div>
  );
};

export default Modal;