import { useState } from "react";

export default function DeleteAccount() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [reason, setReason] = useState("");
  const [agreedToDelete, setAgreedToDelete] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreedToDelete) {
      alert("Please confirm that you want to delete your account.");
      return;
    }

    setLoading(true);

    try {
      // Replace with your actual API endpoint
      const response = await fetch("/api/delete-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, reason }),
      });

      if (response.ok) {
        setSubmitted(true);
        setEmail("");
        setPassword("");
        setReason("");
        setAgreedToDelete(false);
      } else {
        alert("Failed to delete account. Please try again.");
      }
    } catch {
      alert("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-20">
      {submitted ? (
        <div className="text-center">
          <div className="mb-4 text-5xl">✓</div>
          <h1 className="text-3xl font-bold text-stone-900 mb-4">
            Account Deletion Request Received
          </h1>
          <p className="text-stone-600 mb-2">
            We've received your account deletion request.
          </p>
          <p className="text-stone-500 text-sm">
            A confirmation email has been sent to <strong>{email}</strong>. Your
            account will be permanently deleted within 30 days.
          </p>
        </div>
      ) : (
        <>
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-stone-900 mb-4">
              Delete Account
            </h1>
            <p className="text-stone-600">
              We're sorry to see you go. Deleting your account is permanent and
              cannot be undone. All your data will be removed from our servers.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-stone-900 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-stone-900 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            {/* Reason */}
            <div>
              <label className="block text-sm font-medium text-stone-900 mb-2">
                Why are you deleting your account? (Optional)
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Your feedback helps us improve..."
                rows={4}
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Confirmation Checkbox */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={agreedToDelete}
                  onChange={(e) => setAgreedToDelete(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-red-600 cursor-pointer"
                />
                <span className="text-sm text-stone-700">
                  I understand that deleting my account will permanently remove
                  all my data, including my profile, progress, and study
                  history. This action cannot be undone.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading || !agreedToDelete}
                className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-stone-300 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                {loading ? "Processing..." : "Delete My Account"}
              </button>
              <button
                type="button"
                onClick={() => window.history.back()}
                className="px-6 py-3 border border-stone-300 text-stone-900 font-semibold rounded-lg hover:bg-stone-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>

          {/* Warning Box */}
          <div className="mt-10 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-stone-700">
            <strong>⚠️ Before you delete:</strong>
            <ul className="mt-2 space-y-1 ml-4 list-disc">
              <li>
                Download any important data or study materials you want to keep
              </li>
              <li>Your subscription will be cancelled immediately</li>
              <li>
                You'll receive a confirmation email to complete the deletion
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
