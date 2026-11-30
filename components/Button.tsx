interface ButtonProps {
  title: string;
  id: string;
  rightIcon?: React.ReactElement;
  leftIcon?: React.ReactElement;
  containerClass: string;
}

export default function Button({
  title,
  id,
  rightIcon,
  leftIcon,
  containerClass,
}: ButtonProps) {
  return (
    <button
      id={id}
      className={`group hover:opacity-85 relative z-10 w-fit cursor-pointer overflow-hidden rounded-full bg-violet-50 px-7 py-3 text-black ${containerClass}`}
    >
      <span className="relative inline-flex overflow-hidden font-general text-xs uppercase">
        {leftIcon}
        <div>{title}</div>
        {rightIcon}
      </span>
    </button>
  );
}
