interface ColorPickerProps {
  setColor: React.Dispatch<React.SetStateAction<string>>;
}

export default function ColorPicker({ setColor }: ColorPickerProps) {
  const colors: { name: string; class: string }[] = [
    { name: "Black", class: "text-black" },
    { name: "Red", class: "text-red-500" },
    { name: "Blue", class: "text-blue-500" },
    { name: "Green", class: "text-green-500" },
      { name: "Purple", class: "text-purple-500" },
    { name: "Orange", class: "text-orange-500" },
  ];

  return (
    <div className="text-center">
      <p className="font-extrabold mb-2">Choose a color for the name:</p>
      <div className="flex gap-2 justify-center">
        {colors.map((c) => (
          <button
            key={c.name}
            onClick={() => setColor(c.class)}
            className={`${c.class} px-3 py-2 border shadow hover:scale-105 transition`}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}
