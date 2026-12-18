/* -----------------Globals--------------- */
import React, { useState } from 'react';

/* -----------------MaterialUI--------------- */
import { Button, Box, CircularProgress } from '@material-ui/core';

/* -----------------Child components--------------- */
import Breadcrumbs from './Breadcrumbs';

/* -----------------Nextjs--------------- */
import Link from 'next/link';

/* -----------------Types--------------- */

/* -----------------Component--------------- */
const Header = (props) => {
  const { variant, breadcrumbs, link } = props;
  const [changeStatus, setChangeStatus] = useState(true);

  const saveData = () => {
    setChangeStatus(!changeStatus);
  };
  return (
    <Box
      py={3}
      display="flex"
      alignItems="center"
      justifyContent="space-between"
    >
      <Breadcrumbs breadcrumbs={breadcrumbs} />
      {changeStatus ? (
        link ? (
          <Link href={link}>
            <Button color="primary" variant="contained" onClick={saveData}>
              {variant}
            </Button>
          </Link>
        ) : (
          <Button color="primary" variant="contained" onClick={saveData}>
            {variant}
          </Button>
        )
      )
        : (
          <CircularProgress
            color="secondary"
            size={35}
          />
        )
        }
    </Box>
  );
};

export default Header;
