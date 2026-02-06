import React from "react";

type ContainerProps = {
  children?: React.ReactNode;
  classNameStyles?: string;
};

const Container = ({ children, classNameStyles }: ContainerProps) => {
  return (
    <div
      className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${classNameStyles}`}
    >
      {children}
    </div>
  );
};

export default Container;
