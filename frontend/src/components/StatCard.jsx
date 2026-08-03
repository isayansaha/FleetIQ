function StatCard({ title, count, color }) {
    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">

            <h2 className="text-gray-500 text-lg">
                {title}
            </h2>

            <h1 className={`text-5xl font-bold mt-4 ${color}`}>
                {count}
            </h1>

        </div>
    );
}

export default StatCard;