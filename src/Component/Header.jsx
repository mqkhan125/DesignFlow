import React from 'react'
import Button from './Button';

const Header = () => {
  return (
    <div className="bg-red-300 py-5">
      <header className="max-w-[60rem] m-auto flex justify-between items-center text-xl text-black/80">
        <h1 className="text-2xl">
          <span className="text-[tomato] font-extrabold">B</span>rand
        </h1>

        <div className="flex gap-7 items-center">
          <a href="">Features</a>
          <a href="">Use Cases</a>
          <a href="">Integrations</a>
          <a href="">Protfolio</a>
        </div>
        <Button title="Join US" />
      </header>
    </div>
  );
}

export default Header