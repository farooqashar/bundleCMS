/* -----------------MaterialUI--------------- */
import { Paper, Container } from "@material-ui/core";

/* -----------------Child components--------------- */
import Header from "./header.jsx";
import ListTable from "./ListTable.jsx";

/* -----------------Nextjs--------------- */
import Head from "next/head";

/* -----------------Constants--------------- */
import { bundleBreadcrumbs } from "../../lib/admin/constants.jsx";

/* -----------------Componennt--------------- */
const MainBundles = ({ bundles, title }) => {
  return (
    <>
      <Head>
        <title>{title}</title>
      </Head>
      <Container maxWidth="md">
        <Header breadcrumbs={bundleBreadcrumbs} variant="New Bundle" />
        <Paper>
          <ListTable baseURL={"/admin/bundles/"} data={bundles} />
        </Paper>
      </Container>
    </>
  );
};

export default MainBundles;
