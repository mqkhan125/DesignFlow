import React from 'react'

const Button = (prop) => {
  return (
    <>
      <button className="rounded-lg bg-[tomato] px-4 py-1">{prop.title}</button>
    </>
  );
}

export default Button