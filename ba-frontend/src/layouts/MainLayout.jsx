import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <div style={{ padding: 20 }}>
        {children}
      </div>
    </>
  );
}

export default MainLayout;
