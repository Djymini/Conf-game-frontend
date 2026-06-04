type ButtonSize = "sm" | "md" | "lg";

const fontSizes: Record<ButtonSize, string> = {
  sm: "text-xs",
  md: "text-sm sm:text-base",
  lg: "text-lg sm:text-xl",
};

export const LinkButtonPt = (size: ButtonSize) => ({
  root: () => ({
    className: [
      "inline-flex items-center justify-center cursor-pointer border-none !p-0 bg-transparent select-none transition duration-150 active:opacity-75 focus:outline-none",
      fontSizes[size],
      "text-neutral-900 hover:text-primary-700 font-medium hover:underline",
      "dark:text-neutral-100 dark:hover:text-primary-300",
    ].join(" "),
  }),
  label: () => ({
    className: "!p-0 !m-0 font-bold",
  }),
});
