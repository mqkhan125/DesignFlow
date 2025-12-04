import React from 'react'
import Button from "./Button";

const Hero = () => {
  return (
    <div className="max-w-[55rem] m-auto py-[8rem] text-center">
      <h1 className="text-7xl font-serif font-bold">
        The Best Way To{" "}
        <span className="bg-red-300 px-2 rounded-2xl">Review</span> Creative
        Assets
      </h1>
      <p className="text-lg my-7">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aperiam
        voluptatibus tempora numquam laudantium sapiente fuga quibusdam modi,
        explicabo consequuntur recusandae exercitationem. Impedit.
      </p>
      <Button title="Join SubScription" />
    </div>
  );
}

export default Hero