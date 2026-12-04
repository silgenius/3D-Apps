interface ButtonProps {
  title: string;
  id?: string;
  rightIcon?: React.ReactElement;
  leftIcon?: React.ReactElement;
  containerClass?: string;
  onClick?: () => void;
}

export default function Button({
  title,
  id,
  rightIcon,
  leftIcon,
  containerClass,
  onClick,
}: ButtonProps) {
  return (
    <button
      id={id}
      className={`hover:opacity-85 relative z-10 w-fit cursor-pointer overflow-hidden rounded-full bg-violet-50 px-7 py-3 text-black ${containerClass}`}
      onClick={onClick}
    >
      <span className="relative inline-flex overflow-hidden font-general text-xs uppercase gap-1">
        {leftIcon}
        <div>{title}</div>
        {rightIcon}
      </span>
    </button>
  );
}
