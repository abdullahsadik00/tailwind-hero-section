import React from "react";

const Hero1 = () => {
  return (
    <div className="z-10 my-40 flex flex-col items-center justify-center">
      <h1 className="max-w-2xl from-neutral-800 to-neutral-500 bg-gradient-to-b dark:from-neutral-200 dark:to-neutral-500 bg-clip-text text-center text-7xl leading-tight font-bold tracking-normal text-transparent">
        Unleash the power of intuitive finance
      </h1>
      <p className="my-4 w-full max-w-3xl text-center dark:text-neutral-500 dark:selection:bg-neutral-300 text-neutral-400 selection:bg-neutral-700 selection:text-neutral-300 dark:selection:text-neutral-700">
        Say goodbye to the outdated financial tools. Every small business owner,
        regardless of the background, can now manage their business like a pro.
        Simple. Intuitive. And never boring.
      </p>
      <div className="relative flex items-center">
        <button className="z-10 relative overflow-hidden rounded-xl border dark:border-neutral-700 border-neutral-300 px-4 py-2 dark:text-white text-neutral-900">
          <span className="relative z-10">Join the Waitlist</span>
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent dark:via-sky-300 via-sky-500 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-px from-transparent via-sky-300 to-transparent opacity-0 transition-opacity duration-300" />
        </button>
      </div>
    </div>
  );
};

export default Hero1;
