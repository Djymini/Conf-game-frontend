type ButtonSize = "sm" | "md" | "lg";

const sizeClasses: Record<ButtonSize, string> = {
  sm: "!text-sm !py-1.5 !px-3 gap-1.5",
  md: "text-base sm:text-lg !py-2 !px-4 gap-2",
  lg: "text-xl sm:text-2xl !py-3 !px-6 gap-3",
};

const iconSizeClasses: Record<ButtonSize, string> = {
  sm: "!text-sm [text-shadow:0_0_0.5px_currentColor] !mr-2",
  md: "!text-base sm:!text-lg [text-shadow:0_0_1px_currentColor] !mr-2",
  lg: "!text-xl sm:!text-2xl [text-shadow:0_0_1.5px_currentColor] !mr-2",
};

export const PrimaryButtonPt = (
  size: ButtonSize,
  externalClass: string = "",
) => ({
  root: () => ({
    className: [
      externalClass,
      "w-full sm:w-auto flex items-center justify-center font-bold !rounded-full border-none cursor-pointer transition duration-150 active:scale-95 select-none",
      sizeClasses[size],
      "bg-primary-500 hover:bg-primary-700 active:bg-primary-800 text-neutral-50 hover:text-neutral-100",
      "dark:bg-primary-400 dark:hover:bg-primary-200 dark:active:bg-primary-100 dark:text-neutral-950 dark:hover:text-neutral-900",
    ].join(" "),
  }),

  icon: () => ({
    className: iconSizeClasses[size],
  }),
});

export const PrimaryButtonOutlinePt = (
  size: ButtonSize,
  externalClass: string = "",
) => ({
  root: () => ({
    className: [
      externalClass,
      "w-full sm:w-auto flex items-center justify-center font-bold !rounded-full border cursor-pointer transition duration-150 active:scale-95 select-none",
      sizeClasses[size],
      "bg-transparent hover:bg-neutral-200 active:bg-neutral-300 !text-neutral-900 hover:text-neutral-700 border-neutral-300",
      "dark:border-neutral-700 dark:!text-neutral-100 dark:hover:bg-neutral-800 dark:dark:active:bg-neutral-700 dark:hover:text-neutral-100",
    ].join(" "),
  }),

  icon: () => ({
    className: iconSizeClasses[size],
  }),
});
