/* -----------------Globals--------------- */
import React, { useState } from 'react';

/* -----------------MaterialUI--------------- */
import {
  Button, Box, DialogActions, Dialog, DialogTitle,
} from '@material-ui/core';

/* -----------------Nextjs--------------- */
import Link from 'next/link';

/* -----------------Types--------------- */

const OptionalLink = ({ href, children }) => (href ? <Link href={href}>{children}</Link> : children);

/* -----------------Component--------------- */
const Footer = (props) => {
  const {
    variant, dialogTitle, cancelTitle, discardTitle, discardLink, cancelLink,
  } = props;

  const [deleteStatus, setDeleteStatus] = useState(true);
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Box
      py={3}
      display="flex"
      alignItems="center"
      justifyContent="space-between"
    >
      {deleteStatus ? (
        <Button color="error" onClick={handleClickOpen}>
          {variant}
        </Button>
      ) : null}

      <Dialog onClose={handleClose} aria-labelledby="customized-dialog-title" open={open}>
        <DialogTitle id="customized-dialog-title" onClose={handleClose}>
          {dialogTitle}
        </DialogTitle>
        <DialogActions>
          <OptionalLink href={cancelLink}>
            <Button autoFocus onClick={handleClose} color="primary">
              {cancelTitle}
            </Button>
          </OptionalLink>

          <OptionalLink href={discardLink}>
            <Button autoFocus onClick={handleClose} color="primary">
              {discardTitle}
            </Button>
          </OptionalLink>
        </DialogActions>
      </Dialog>

    </Box>
  );
};

export default Footer;
