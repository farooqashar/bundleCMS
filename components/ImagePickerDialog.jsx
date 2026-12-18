import React from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@material-ui/core';

const ImagePickerDialog = ({ visible, callback }) => (
  <Dialog open={visible} onClose={callback}>
    <DialogTitle>Upload Logo</DialogTitle>
    <DialogContent>
      <input type="file" accept="image/*" />
    </DialogContent>
    <DialogActions>
      <Button onClick={callback}>Cancel</Button>
      <Button onClick={callback} color="primary">Done</Button>
    </DialogActions>
  </Dialog>
);

export default ImagePickerDialog;
