interface ButtonProps {
  text: string;
}

const Button = ({ text }: ButtonProps) => {
  return (
    <button className="rounded bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700">
      {text}
    </button>
  );
};

export default Button;
