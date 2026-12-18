/* -----------------Child components--------------- */
import MainPublishers from "../../../components/admin/MainPublishers.jsx";

/* -----------------Utils--------------- */
import { getAllPublishers, getPublishersTitle } from "../../../lib/admin/utils.jsx";

/* -----------------Page--------------- */
const Page = ({ publishers, title }) => {
  return <MainPublishers title={title} publishers={publishers}></MainPublishers>;
};

export const getServerSideProps = async () => {
  const publishers = getAllPublishers();
  const title = getPublishersTitle();
  return {
    props: {
      publishers,
      title
    }
  };
} 

export default Page;
