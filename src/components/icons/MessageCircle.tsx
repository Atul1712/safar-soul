import { LucideProps } from "lucide-react";

export const MessageCircle = ({ ...props }: LucideProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="m22 2-7 2-7a4 4 0 0 1-1 1v10a4 4 0 0 1-1 1l-7 7Z" />
    <path d="M16 8a2 2 0 1 0 4 0 2 2 0 0 0-4 0" />
  </svg>
);

export default MessageCircle;