import React from "react";

const Hero1 = () => {
  return (
    <div className="my-40 flex flex-col items-center justify-center">
      <h1 className="text-7xl font-bold max-w-2xl tracking-normal leading-tight text-center text-transparent bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text">Unleash the power of intuitive finance</h1>
      <p className=" max-w-3xl w-full text-center text-neutral-400 my-4 selection:text-neutral-300 selection:bg-neutral-700">Say goodbye to the outdated financial tools. Every small business owner, regardless of the background, can now manage their business like a pro. Simple. Intuitive. And never boring.
</p>
<div className="flex item-center">
<button className="border border-neutral-700 rounded-xl px-4 text-white py-2 relative">
    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-r from-transparent via-sky-300 to-transparent  h-px"></div>
    Join the Waitlist</button>
</div>
    </div>
  );
};

export default Hero1;
