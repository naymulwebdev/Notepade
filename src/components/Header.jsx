export default function Header({ darkMode, toggleDarkMode }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
      <h1 className="text-4xl md:text-5xl font-bold text-indigo-700 dark:text-indigo-400">
        My Note Pad 📝
      </h1>

      <button
        onClick={toggleDarkMode}
        className="px-5 py-2.5 rounded-full bg-gray-200 dark:bg-gray-700 
                   text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 
                   transition flex items-center gap-2 font-medium"
      >
        {darkMode ? '☀️ Light' : '🌙 Dark'}
      </button>
    </div>
  )
}