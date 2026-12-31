// Fee for one month
const FEE_PER_MONTH = 1500;

export default function PassCard({
  name,
  studentId,
  route,
  slot,
  months,
  onReset,
}: {
  name: string;
  studentId: string;
  route: string;
  slot: string;
  months: number;
  onReset: () => void;
}) {
  // Total fee in Tk
  const total = FEE_PER_MONTH * months;

  return (
    <div className="w-full max-w-md rounded-xl border-t-8 border-green-500 bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-bold text-gray-800">Transport Pass Confirmed</h2>

      {/* Details line by line */}
      <div className="space-y-2 text-gray-700">
        <p>Name: {name}</p>
        <p>ID: {studentId}</p>
        <p>Route: {route}</p>
        <p>Pickup slot: {slot}</p>
        <p>Months: {months}</p>
      </div>

      <p className="mt-4 text-2xl font-bold text-gray-900">Total fee: {total} Tk</p>

      <button
        onClick={onReset}
        className="mt-6 w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}