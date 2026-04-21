/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./public/index.html"
    ],
    safelist: [
        // Add your dynamic color classes here
        'bg-blue-500', 'bg-green-500', 'bg-red-500', 'bg-yellow-500',
        'text-blue-600', 'text-green-600', 'text-red-600', 'text-yellow-600',
        'bg-blue-50', 'bg-green-50', 'bg-red-50', 'bg-yellow-50',
        'border-blue-200', 'border-green-200', 'border-red-200', 'border-yellow-200',
        'ring-blue-300', 'ring-green-300', 'ring-red-300',
    ],
    theme: {
        extend: {},
    },
    plugins: [],
}