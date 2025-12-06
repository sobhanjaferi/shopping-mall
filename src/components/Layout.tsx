import React from "react";
import NavBar from "./NavBar";
import Container from "./container";

interface Tchildren {
  children: React.ReactNode;
}

function Layout({ children }: Tchildren) {
  return (
    <>
      <NavBar />
      <Container>{children}</Container>
    </>
  );
}

export default Layout;
