export default function Sidebar({ history, onSelect }) {
  return (
    <aside className="w-64 bg-gray-800 text-white h-full p-4 overflow-y-auto">
      <h2 className="text-xl mb-3 font-semibold">🕘 History</h2>
      {history.length === 0 ? (
        <p className="text-gray-400">No history yet</p>
      ) : (
        <ul>
          {history.map((item, idx) => (
            <li
              key={idx}
              onClick={() => onSelect(item)}
              className="p-2 hover:bg-gray-700 rounded cursor-pointer"
            >
              {item.prompt.slice(0, 40)}...
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
