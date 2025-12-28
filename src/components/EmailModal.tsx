import { useState } from "react";

type Props = {
  onSubmit: (email: string) => void;
  onClose: () => void;
};

export default function EmailModal({ onSubmit, onClose }: Props) {
  const [email, setEmail] = useState("");

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-80">
        <h3 className="text-lg font-medium mb-4">
          Enter your email
        </h3>

        <input
          type="email"
          placeholder="you@example.com"
          className="border w-full px-3 py-2 rounded mb-4"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1 text-gray-600"
          >
            Cancel
          </button>

          <button
            onClick={() => email && onSubmit(email)}
            className="bg-primary text-white px-4 py-1 rounded"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
