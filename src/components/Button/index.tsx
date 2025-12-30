type Props = {
  label: string;
};

export function Button({ label }: Props) {
  return (
    <button
      type="submit"
      className=" bg-slate-600 text-zinc-200 p-2 rounded-md font-bold"
    >
      {label}
    </button>
  );
}
