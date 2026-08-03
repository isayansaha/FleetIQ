function VehicleTable({ vehicles }) {

    return (

        <div className="bg-white rounded-xl shadow-md mt-10 overflow-hidden">

            <div className="p-6 border-b">

                <h2 className="text-2xl font-bold">
                    Vehicle List
                </h2>

            </div>

            <table className="w-full">

                <thead className="bg-gray-100">

                    <tr>

                        <th className="text-left p-4">Vehicle Number</th>

                        <th className="text-left p-4">Manufacturer</th>

                        <th className="text-left p-4">Model</th>

                        <th className="text-left p-4">Status</th>

                    </tr>

                </thead>

                <tbody>

                    {vehicles.map((vehicle) => (

                        <tr
                            key={vehicle._id}
                            className="border-b hover:bg-gray-50"
                        >

                            <td className="p-4">
                                {vehicle.vehicleNumber}
                            </td>

                            <td className="p-4">
                                {vehicle.manufacturer}
                            </td>

                            <td className="p-4">
                                {vehicle.model}
                            </td>

                            <td className="p-4">

                                <span
                                    className={`px-3 py-1 rounded-full text-white text-sm font-semibold
                                    ${
                                        vehicle.status === "ACTIVE"
                                            ? "bg-green-500"
                                            : vehicle.status === "IDLE"
                                            ? "bg-yellow-500"
                                            : "bg-red-500"
                                    }`}
                                >
                                    {vehicle.status}
                                </span>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default VehicleTable;