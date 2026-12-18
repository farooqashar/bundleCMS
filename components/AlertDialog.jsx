import React from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@material-ui/core';

const AlertDialog = ({ config, visible }) => {
  const {
    title,
    message,
    positiveButtonText,
    negativeButtonText,
    onButtonPressed,
  } = config;
  const close = () => onButtonPressed(false);

  return (
    <Dialog open={visible} onClose={close}>
      <DialogTitle>{title}</DialogTitle>
      {message && (
        <DialogContent>
          <DialogContentText>{message}</DialogContentText>
        </DialogContent>
      )}
      <DialogActions>
        <Button onClick={close}>{negativeButtonText}</Button>
        <Button onClick={close} color="primary">{positiveButtonText}</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AlertDialog;
