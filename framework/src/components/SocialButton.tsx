interface SocialButtonProps {
  className: string;
  label: string;
  onClick: () => void;
}

export function SocialButton({ className, label, onClick }: SocialButtonProps) {
  return (
    <button
      type="button"
      className={`social-btn ${className}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
