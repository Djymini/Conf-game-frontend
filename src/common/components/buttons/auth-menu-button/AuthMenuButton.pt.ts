/* eslint-disable @typescript-eslint/no-explicit-any */
export const AuthMenuButtonPt = () => ({
  root: () => ({
    className: [
      "w-12 h-12 aspect-square flex items-center justify-center font-bold !rounded-full shadow-md border-none cursor-pointer",
      "transition duration-150 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 select-none",
      "bg-primary-500 hover:bg-primary-700 active:bg-primary-800 text-neutral-50 hover:text-neutral-100 focus:ring-primary-500",
      "dark:bg-primary-400 dark:hover:bg-primary-200 dark:active:bg-primary-100 dark:text-neutral-950 dark:hover:text-neutral-900",
    ].join(" "),
  }),

  label: () => ({
    className: "font-bold text-base uppercase",
  }),
});

export const AuthMenuPt = () => ({
  root: () => ({
    className:
      "p-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg shadow-lg min-w-[12rem]",
  }),

  menuitem: ({ context }: any) => ({
    className: [
      "rounded-md transition-colors duration-150 my-0.5",
      context?.item?.label === "Deconnexion"
        ? "hover:bg-red-50 dark:hover:bg-red-950/30"
        : "hover:bg-neutral-100 dark:hover:bg-neutral-800",
    ].join(" "),
  }),

  action: ({ context }: any) => ({
    className: [
      "flex items-center gap-3 px-3 py-2 cursor-pointer no-underline select-none rounded-md",
      context?.item?.label === "Deconnexion"
        ? "text-red-600 dark:text-red-400 font-semibold"
        : "text-neutral-700 dark:text-neutral-300 font-medium",
    ].join(" "),
  }),

  icon: ({ context }: any) => ({
    className: [
      "text-sm",
      context?.item?.label === "Deconnexion"
        ? "text-red-500 dark:text-red-400"
        : "text-neutral-500 dark:text-neutral-400",
    ].join(" "),
  }),

  label: () => ({
    className: "text-sm",
  }),
});
