import React from "react";

type LoadingSpinnerProps = {
  /** Tailwind color classes like text-slate-600 or text-primary */
  colorClass?: string;
  /** Size in Tailwind units — '4', '6', '8', etc. */
  size?: "4" | "6" | "8" | "10" | "12";
  /** Accessible label text (not visible on screen) */
  label?: string;
};

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  colorClass = "text-gray-600",
  size = "6",
  label = "Loading...",
}) => {
  const px =
    {
      "4": "h-4 w-4",
      "6": "h-6 w-6",
      "8": "h-8 w-8",
      "10": "h-10 w-10",
      "12": "h-12 w-12",
    }[size] ?? "h-6 w-6";

  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-flex items-center justify-center ${colorClass}`}
    >
      <svg
        className={`${px} animate-spin`}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Faded circle background */}
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
};

export default LoadingSpinner;
