import React from 'react'

const Grid_Component = () => {
  return (
    <div className='max-w-5xl mx-auto border-x border-neutral-200 w-full bg-gray-100 min-h-screen'>
        <div className="grid grid-cols-4 gap-4 p-4"> 
            <div className="h-60 w-full shrink-0 bg-red-300 col-span-1"/>
            <div className="h-60 w-full shrink-0 bg-sky-300 col-span-2"/>
            <div className="h-60 w-full shrink-0 bg-cyan-300 col-span-1"/>
            <div className="h-60 w-full shrink-0 bg-zinc-300 col-span-3"/>
            <div className="h-60 w-full shrink-0 bg-violet-300 col-span-1"/>
            <div className="h-60 w-full shrink-0 bg-purple-300 col-span-2"/>
            <div className="h-60 w-full shrink-0 bg-yellow-300 col-span-1"/>
        </div>
    </div>
  )
}

export default Grid_Component