type Props = {
  label: string;
  fieldID: string;
};

export function Field({ label, fieldID }: Props) {
  return (
    <>
      <label htmlFor="email" className="font-bold text-md mb-1 ">
        {label}
      </label>
      <input
        type={fieldID}
        id={fieldID}
        name={fieldID}
        className="border-2 p-1 rounded-md"
      />
    </>
  );
}
