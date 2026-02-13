type counterProps = {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
};

function increament(setCount: React.Dispatch<React.SetStateAction<number>>) {
  return () => setCount((c) => c + 1);
}

export function Counter({ count, setCount }: counterProps) {
  return (
    <div>
      <button className="bg-gray-100 w-40 p-1" onClick={increament(setCount)}>
        {count}
      </button>
    </div>
  );
}
