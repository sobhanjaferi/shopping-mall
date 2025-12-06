interface Tchildren {
  children: React.ReactNode;
}

function Container({ children }: Tchildren) {
  return <div className="container mx-auto">{children}</div>;
}

export default Container;
