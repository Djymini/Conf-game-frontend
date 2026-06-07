export const SidebarMenuButtonPt = () => ({
  root: () => ({
    className: [
      "w-12 h-12 aspect-square flex items-center justify-center font-bold !rounded-xl cursor-pointer !p-0",
      "transition duration-150 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 select-none",
      "bg-transparent border border-neutral-300 text-neutral-800 hover:bg-neutral-100 active:bg-neutral-200 focus:ring-neutral-400",
      "dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:active:bg-neutral-700",
    ].join(" "),
  }),
  icon: () => ({
    className: "!text-lg font-bold !m-0",
  }),
  label: () => ({
    className: "hidden",
  }),
});

export const SidebarMenuPt = () => ({
  root: () => ({
    className: [
      "!h-screen p-6 bg-white dark:bg-neutral-900 shadow-2xl border-r border-neutral-200 dark:border-neutral-800",
      "!w-80 md:!w-96 top-0 left-0",
    ].join(" "),
  }),
  header: () => ({
    className:
      "flex flex-row-reverse items-center justify-between pb-4 mb-2 border-b border-neutral-100 dark:border-neutral-800",
  }),
  closeButton: () => ({
    className:
      "w-8 h-8 flex items-center justify-center !rounded-full text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition duration-150",
  }),
});
