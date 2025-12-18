export default function ImageDisplay({ imageUrl, prompt }) {
  return (
    <div className="relative flex justify-center items-center h-[400px] bg-gray-100 rounded-lg shadow-inner">
      {imageUrl ? (
        <img
          src={`http://localhost:8000/${imageUrl}`}
          alt="Generated"
          className="max-h-full rounded-lg shadow-lg"
        />
      ) : (
        <p className="text-gray-400">No image generated yet</p>
      )}
      {prompt && (
        <p className="absolute text-white text-xl font-semibold bg-black bg-opacity-40 px-3 py-1 rounded">
          {prompt}
        </p>
      )}
    </div>
  );
}
