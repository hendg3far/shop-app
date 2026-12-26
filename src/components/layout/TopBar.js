export default function TopBar() {
  return (
    <section className="top-bar pt-2 pb-7 bg-gradient-to-b from-navy to-navy-dark font-nunito text-white">
      <div className="container mx-auto px-8">
        <div className="flex justify-between items-center text-sm">
          <p className="text-center uppercase text-xs">
            Free express shipping on orders $500!
          </p>

          <div className="group relative justify-self-end">
            <button
              type="button"
              className="flex items-center gap-2 text-gray-300 hover:text-white"
            >
              English
              <svg
                className="h-3 w-3"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M2 4l4 4 4-4" />
              </svg>
            </button>

            <div className="invisible absolute right-0 top-full z-50 pt-2 group-hover:visible group-focus-within:visible">
              <ul className="w-32 rounded-md bg-white py-1 text-gray-700 shadow-lg">
                <li className="px-4 py-2 font-bold text-navy-dark">English</li>
                <li className="px-4 py-2 hover:bg-gray-100">العربية</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
