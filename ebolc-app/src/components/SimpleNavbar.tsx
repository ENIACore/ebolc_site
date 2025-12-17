import { useNavigate } from 'react-router-dom';

export default function SimpleNavbar() {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-color-main-dark z-50">
      <div className="flex items-center px-4 py-3">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-color-main border-2 border-color-main px-4 py-2 rounded hover:bg-color-main transition-colors cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          <span className="font-semibold">Homepage</span>
        </button>
      </div>
    </nav>
  );
}
