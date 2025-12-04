import React from 'react'

const Footer = () => {
  return (
    <footer>
      <div className="bg-red-300 py-5">
        <header className="max-w-[66rem] m-auto flex justify-between text-lg text-black/80 pb-7">
          <h1 className="text-2xl">
            <span className="text-[tomato] font-extrabold">B</span>rand
          </h1>
          <div className="gap-1 items-center flex flex-col">
            <div className="font-bold mb-3">Company</div>
            <a href="">Features</a>
            <a href="">Use Cases</a>
            <a href="">Integrations</a>
            <a href="">Protfolio</a>
          </div>

          <div className="flex gap-1 items-center flex-col">
            <div className="font-bold mb-3">Company</div>
            <a href="">Features</a>
            <a href="">Use Cases</a>
            <a href="">Integrations</a>
            <a href="">Protfolio</a>
          </div>

          <div className="gap-1 items-center flex flex-col">
            <div className="font-bold mb-3">Company</div>
            <a href="">Features</a>
            <a href="">Use Cases</a>
            <a href="">Integrations</a>
            <a href="">Protfolio</a>
          </div>

          <div className="gap-1 items-center flex flex-col">
            <div className="font-bold mb-3">Company</div>
            <a href="">Features</a>
            <a href="">Use Cases</a>
            <a href="">Integrations</a>
            <a href="">Protfolio</a>
          </div>
        </header>
        <div className="w-full h-[1px] bg-[tomato]"></div>
        <div className="max-w-[55rem] m-auto flex justify-between items-center">
          <p className="pt-2">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ullam,
            incidunt!
          </p>
          <div className="flex gap-7">
            <a href="" className="font-extrabold text-xl">
              T
            </a>
            <a href="" className="font-extrabold text-xl">
              X
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer