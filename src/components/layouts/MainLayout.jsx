import ScrollToTop from "../common/scroll-to-top/ScrollToTop";
import Switcher from "../common/swich/Switcher";
import { Footer } from "./Footer";
import Header from "./Header";
import { Toaster } from "react-hot-toast";

const MainLayout = ({ children }) => {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <Switcher />
      <ScrollToTop />
      <Toaster
        toastOptions={{
          style: {
            background: "#0f172a",
            color: "#fff",
            border: "1px solid #ffa80f",
            padding: "1rem",
          },
          error: {
            icon: "⚠️",
          },
          success: {
            icon: "👏",
          },
          duration: 3000,
        }}
      />
    </>
  );
};

export default MainLayout;