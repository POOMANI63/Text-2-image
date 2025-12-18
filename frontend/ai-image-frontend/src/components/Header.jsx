export default function Header({ user }) {
  return (
    <header className="flex justify-between items-center p-4 bg-gray-900 text-white shadow">
      <h1 className="text-2xl font-bold">AI Image Generator</h1>
      <div className="flex items-center space-x-3">
        <span className="text-gray-300">👤 {user?.username || "Guest"}</span>
      </div>
    </header>
  );
}
