import { Link } from "react-router-dom";

export default function ExpenseButton() {
  return (
    <>
      <div className="flex justify-end fixed bottom-22 right-3">
        <Link
          to="/selectgroup"
          state={{ from: "addexpense" }}
          className="btn btn-secondary mt-5 rounded-full capitalize"
        >
          + Add expense
        </Link>
      </div>
    </>
  );
}
