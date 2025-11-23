import Footer from "./Footer";
import Header from "./Header";
import { LayoutProps } from "../../interface";

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      {/* ضفت pt-32 باش المحتوى مايغطيهش الهيدر حيت درنا ليه fixed */}
      <main className="pt-32 min-h-screen">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;