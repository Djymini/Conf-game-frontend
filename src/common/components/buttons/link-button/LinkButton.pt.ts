type ButtonSize = "sm" | "md" | "lg";

const fontSizes: Record<ButtonSize, string> = {
  sm: "!text-sm",
  md: "!text-base sm:!text-lg",
  lg: "!text-xl sm:!text-2xl",
};

export const LinkButtonPt = (size: ButtonSize) => ({
  root: () => ({
    className: [
      "inline-flex items-center justify-center cursor-pointer border-none !p-0 bg-transparent select-none transition duration-150 active:opacity-75 focus:outline-none",
      fontSizes[size],
      "text-neutral-950 hover:text-primary-700 font-medium hover:underline",
      "dark:text-neutral-50 dark:hover:text-primary-300",
    ].join(" "),
  }),
  label: () => ({
    className: "!p-0 !m-0 font-bold",
  }),
});
