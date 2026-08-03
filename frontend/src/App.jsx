import StatCard from "./components/StatCard";

function App() {
    return (
        <div className="min-h-screen bg-slate-100 p-10">

            <h1 className="text-4xl font-bold mb-8">
                FleetIQ Dashboard
            </h1>

            <div className="grid grid-cols-4 gap-6">

                <StatCard
                    title="Vehicles"
                    count="125"
                    color="text-blue-600"
                />

                <StatCard
                    title="Active"
                    count="84"
                    color="text-green-600"
                />

                <StatCard
                    title="Idle"
                    count="28"
                    color="text-yellow-500"
                />

                <StatCard
                    title="Offline"
                    count="13"
                    color="text-red-600"
                />

            </div>

        </div>
    );
}

export default App; 