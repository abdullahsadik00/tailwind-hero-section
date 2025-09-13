import React from "react";

const Keyboard = () => {
  return (
    <div className="flex flex-col items-center justify-center dark:bg-neutral-900 bg-neutral-100">
      <div className="h-[320px] w-[830px] overflow-hidden rounded-lg bg-zinc-800/80 daark:bg-zinc-800/80 p-2 pb-4">
        {/* first row */}
        <div className="flex shrink-0 gap-2">
          <div className="flex h-12 w-12 flex-1 cursor-pointer flex-col content-end items-start justify-end gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="p-2 text-[10px]">ESC</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-brightness-down"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
              <path d="M12 5l0 .01" />
              <path d="M17 7l0 .01" />
              <path d="M19 12l0 .01" />
              <path d="M17 17l0 .01" />
              <path d="M12 19l0 .01" />
              <path d="M7 17l0 .01" />
              <path d="M5 12l0 .01" />
              <path d="M7 7l0 .01" />
            </svg>
            <span className="text-xs font-extralight">F1</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="icon icon-tabler icons-tabler-filled icon-tabler-brightness-down"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M12 8a4 4 0 1 1 -3.995 4.2l-.005 -.2l.005 -.2a4 4 0 0 1 3.995 -3.8z" />
              <path d="M12 4a1 1 0 0 1 .993 .883l.007 .127a1 1 0 0 1 -1.993 .117l-.007 -.127a1 1 0 0 1 1 -1z" />
              <path d="M17 6a1 1 0 0 1 .993 .883l.007 .127a1 1 0 0 1 -1.993 .117l-.007 -.127a1 1 0 0 1 1 -1z" />
              <path d="M19 11a1 1 0 0 1 .993 .883l.007 .127a1 1 0 0 1 -1.993 .117l-.007 -.127a1 1 0 0 1 1 -1z" />
              <path d="M17 16a1 1 0 0 1 .993 .883l.007 .127a1 1 0 0 1 -1.993 .117l-.007 -.127a1 1 0 0 1 1 -1z" />
              <path d="M12 18a1 1 0 0 1 .993 .883l.007 .127a1 1 0 0 1 -1.993 .117l-.007 -.127a1 1 0 0 1 1 -1z" />
              <path d="M7 16a1 1 0 0 1 .993 .883l.007 .127a1 1 0 0 1 -1.993 .117l-.007 -.127a1 1 0 0 1 1 -1z" />
              <path d="M5 11a1 1 0 0 1 .993 .883l.007 .127a1 1 0 0 1 -1.993 .117l-.007 -.127a1 1 0 0 1 1 -1z" />
              <path d="M7 6a1 1 0 0 1 .993 .883l.007 .127a1 1 0 0 1 -1.993 .117l-.007 -.127a1 1 0 0 1 1 -1z" />
            </svg>
            <span className="text-xs font-extralight">F2</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-box-margin"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M8 8h8v8h-8z" />
              <path d="M4 4v.01" />
              <path d="M8 4v.01" />
              <path d="M12 4v.01" />
              <path d="M16 4v.01" />
              <path d="M20 4v.01" />
              <path d="M4 20v.01" />
              <path d="M8 20v.01" />
              <path d="M12 20v.01" />
              <path d="M16 20v.01" />
              <path d="M20 20v.01" />
              <path d="M20 16v.01" />
              <path d="M20 12v.01" />
              <path d="M20 8v.01" />
              <path d="M4 16v.01" />
              <path d="M4 12v.01" />
              <path d="M4 8v.01" />
            </svg>
            <span className="text-xs font-extralight">F3</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-search"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
              <path d="M21 21l-6 -6" />
            </svg>
            <span className="text-xs font-extralight">F4</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-alert-triangle"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M12 9v4" />
              <path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z" />
              <path d="M12 16h.01" />
            </svg>
            <span className="text-xs font-extralight">F5</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-player-track-prev"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M21 5v14l-8 -7z" />
              <path d="M10 5v14l-8 -7z" />
            </svg>
            <span className="text-xs font-extralight">F6</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-caret-left"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M14 6l-6 6l6 6v-12" />
            </svg>
            <span className="text-xs font-extralight">F7</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-player-skip-forward"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M4 5v14l12 -7z" />
              <path d="M20 5l0 14" />
            </svg>
            <span className="text-xs font-extralight">F8</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-player-track-next"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M3 5v14l8 -7z" />
              <path d="M14 5v14l8 -7z" />
            </svg>
            <span className="text-xs font-extralight">F9</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-volume-3"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
              <path d="M16 10l4 4m0 -4l-4 4" />
            </svg>
            <span className="text-xs font-extralight">F10</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-volume-2"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M15 8a5 5 0 0 1 0 8" />
              <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
            </svg>
            <span className="text-xs font-extralight">F11</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-volume"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M15 8a5 5 0 0 1 0 8" />
              <path d="M17.7 5a9 9 0 0 1 0 14" />
              <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
            </svg>
            <span className="text-xs font-extralight">F12</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <div className="h-8 w-8 rounded-full bg-neutral-950 shadow shadow-neutral-700/60"></div>
          </div>
        </div>
        {/* second row */}
        <div className="my-1 flex shrink-0 gap-2">
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">~</span>
            <span className="text-xs font-extralight">`</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">~</span>
            <span className="text-xs font-extralight">1</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">~</span>
            <span className="text-xs font-extralight">2</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">F1</span>
            <span className="text-xs font-extralight">3</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">F1</span>
            <span className="text-xs font-extralight">4</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">F1</span>
            <span className="text-xs font-extralight">5</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">F1</span>
            <span className="text-xs font-extralight">F6</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">F1</span>
            <span className="text-xs font-extralight">7</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">F1</span>
            <span className="text-xs font-extralight">8</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">F1</span>
            <span className="text-xs font-extralight">9</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">F1</span>
            <span className="text-xs font-extralight">0</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">_</span>
            <span className="text-xs font-extralight">-</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">+</span>
            <span className="text-xs font-extralight">=</span>
          </div>
          <div className="flex h-12 w-12 flex-1 cursor-pointer flex-col content-end items-end justify-end gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="p-2 text-[10px]">delete</span>
          </div>
        </div>
        {/* third row */}
        <div className="my-1 flex shrink-0 gap-2">
          <div className="flex h-12 w-12 flex-1 cursor-pointer flex-col content-end items-start justify-end gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="p-2 text-[10px]">tab</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">Q</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">W</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">E</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">R</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">T</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">Y</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">U</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">I</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">O</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">P</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">&#123;</span>
            <span className="text-xs font-extralight">&#91;</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">&#125;</span>
            <span className="text-xs font-extralight">&#93;</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">|</span>
            <span className="text-xs font-extralight">\</span>
          </div>
        </div>
        {/* fourth row */}
        <div className="my-1 flex shrink-0 gap-2">
          <div className="flex h-12 w-12 flex-1 cursor-pointer flex-col content-end items-start justify-end gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="p-2 text-[10px]">caps lock</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">A</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">S</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">D</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">F</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">G</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">H</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">J</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">K</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">L</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">:</span>
            <span className="text-xs font-extralight">;</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">""</span>
            <span className="text-xs font-extralight">'</span>
          </div>
          <div className="flex h-12 w-12 flex-1 cursor-pointer flex-col items-end justify-end gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="p-2 text-xs font-extralight">return</span>
          </div>
        </div>
        {/* fifth row */}
        <div className="my-1 flex shrink-0 gap-2">
          <div className="flex h-12 w-12 flex-1 cursor-pointer flex-col content-end items-start justify-end gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="p-2 text-[10px]">shift</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">Z</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">X</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">C</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">V</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">B</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">N</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">M</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">&lt;</span>
            <span className="text-xs font-extralight">,</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">&gt;</span>
            <span className="text-xs font-extralight">.</span>
          </div>
          <div className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">?</span>
            <span className="text-xs font-extralight">/</span>
          </div>
          <div className="flex h-12 w-12 flex-1 cursor-pointer flex-col items-end justify-end gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="p-2 text-xs font-extralight">shift</span>
          </div>
        </div>
        {/* sixth row */}
        <div className="my-1 flex shrink-0 gap-2">
          <div className="flex h-12 w-12 cursor-pointer flex-col content-end items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-[10px]">fn</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="icon icon-tabler icons-tabler-outline icon-tabler-world"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
              <path d="M3.6 9h16.8" />
              <path d="M3.6 15h16.8" />
              <path d="M11.5 3a17 17 0 0 0 0 18" />
              <path d="M12.5 3a17 17 0 0 1 0 18" />
            </svg>
          </div>
          <div className="flex h-12 w-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">⌃</span>
            <span className="text-xs font-extralight">control</span>
          </div>
          <div className="flex h-12 w-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">⌥</span>
            <span className="text-xs font-extralight">options</span>
          </div>
          <div className="flex h-12 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">⌘</span>
            <span className="text-xs font-extralight">commands</span>
          </div>
          <div className="flex h-12 w-12 flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">space bar</span>
          </div>
          <div className="flex h-12 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">⌘</span>
            <span className="text-xs font-extralight">commands</span>
          </div>
          <div className="flex h-12 w-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
            <span className="text-xs font-extralight">⌥</span>
            <span className="text-xs font-extralight">options</span>
          </div>
          {/* parent div */}
          <div className="flex flex-col gap-px">
            <div className="ml-13 flex h-[23px] w-12 cursor-pointer items-center justify-center rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="#fff"
                class="icon icon-tabler icons-tabler-filled icon-tabler-caret-up"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M11.293 7.293a1 1 0 0 1 1.32 -.083l.094 .083l6 6l.083 .094l.054 .077l.054 .096l.017 .036l.027 .067l.032 .108l.01 .053l.01 .06l.004 .057l.002 .059l-.002 .059l-.005 .058l-.009 .06l-.01 .052l-.032 .108l-.027 .067l-.07 .132l-.065 .09l-.073 .081l-.094 .083l-.077 .054l-.096 .054l-.036 .017l-.067 .027l-.108 .032l-.053 .01l-.06 .01l-.057 .004l-.059 .002h-12c-.852 0 -1.297 -.986 -.783 -1.623l.076 -.084l6 -6z" />
              </svg>
            </div>
            <div className="flex gap-1">
              <div className="flex h-[23px] w-12 cursor-pointer items-center justify-center rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="#fff"
                  class="icon icon-tabler icons-tabler-filled icon-tabler-caret-left"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M13.883 5.007l.058 -.005h.118l.058 .005l.06 .009l.052 .01l.108 .032l.067 .027l.132 .07l.09 .065l.081 .073l.083 .094l.054 .077l.054 .096l.017 .036l.027 .067l.032 .108l.01 .053l.01 .06l.004 .057l.002 .059v12c0 .852 -.986 1.297 -1.623 .783l-.084 -.076l-6 -6a1 1 0 0 1 -.083 -1.32l.083 -.094l6 -6l.094 -.083l.077 -.054l.096 -.054l.036 -.017l.067 -.027l.108 -.032l.053 -.01l.06 -.01z" />
                </svg>
              </div>
              <div className="flex h-[23px] w-12 cursor-pointer items-center justify-center rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="#fff"
                  class="icon icon-tabler icons-tabler-filled icon-tabler-caret-down"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M18 9c.852 0 1.297 .986 .783 1.623l-.076 .084l-6 6a1 1 0 0 1 -1.32 .083l-.094 -.083l-6 -6l-.083 -.094l-.054 -.077l-.054 -.096l-.017 -.036l-.027 -.067l-.032 -.108l-.01 -.053l-.01 -.06l-.004 -.057v-.118l.005 -.058l.009 -.06l.01 -.052l.032 -.108l.027 -.067l.07 -.132l.065 -.09l.073 -.081l.094 -.083l.077 -.054l.096 -.054l.036 -.017l.067 -.027l.108 -.032l.053 -.01l.06 -.01l.057 -.004l12.059 -.002z" />
                </svg>
              </div>
              <div className="flex h-[23px] w-12 cursor-pointer items-center justify-center rounded-lg border border-gray-200/50 bg-neutral-900 text-2xl font-semibold text-white shadow-lg shadow-gray-200/90 transition duration-200 ease-in-out select-none hover:scale-95 hover:shadow-none">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="#fff"
                  class="icon icon-tabler icons-tabler-filled icon-tabler-caret-right"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M9 6c0 -.852 .986 -1.297 1.623 -.783l.084 .076l6 6a1 1 0 0 1 .083 1.32l-.083 .094l-6 6l-.094 .083l-.077 .054l-.096 .054l-.036 .017l-.067 .027l-.108 .032l-.053 .01l-.06 .01l-.057 .004l-.059 .002l-.059 -.002l-.058 -.005l-.06 -.009l-.052 -.01l-.108 -.032l-.067 -.027l-.132 -.07l-.09 -.065l-.081 -.073l-.083 -.094l-.054 -.077l-.054 -.096l-.017 -.036l-.027 -.067l-.032 -.108l-.01 -.053l-.01 -.06l-.004 -.057l-.002 -12.059z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Keyboard;
