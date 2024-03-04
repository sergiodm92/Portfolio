"use client";
import React, { useEffect } from "react";
import styles from "./styles.module.css";

export const Modal = ({ text, setIsOpen }) => {
  const disableBodyScroll = () => {
    document.documentElement.style.overflow = "hidden";
  };

  const enableBodyScroll = () => {
    document.documentElement.style.overflow = "visible";
  };

  useEffect(() => {
    disableBodyScroll();

    return () => {
      enableBodyScroll();
    };
  }, []);

  return (
    <div className={styles.modalContainer}>
      <div className={styles.modal}>
        <div className={styles.close} onClick={() => setIsOpen(false)}/>
        <span>{text}</span>
      </div>
    </div>
  );
};
