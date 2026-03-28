import Layout from "@/components/Layout";
import { useSession } from "next-auth/react";
import { useEffect, useState } from 'react';

export default function Home() {
    const { data: session } = useSession();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('/api/dashboard')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch dashboard data');
                return res.json();
            })
            .then(json => {
                //console.log('Dashboard API response:', json);
                setData(json);
                setLoading(false);
            })
            .catch(err => {
                console.error('Fetch error:', err);
                setError(err.message);
                setLoading(false);
            });
    }, []);

    return (
        <Layout>
            <div className="text-blue-900 flex justify-between mb-4">
                <h2 className="text-blue-900 flex">
                    Hello , <b>{session?.user?.name}</b>
                </h2>
                <div className="flex bg-gray-200 text-black rounded-lg overflow-hidden">
                    <img src={session?.user?.image || "/default-avatar.png"} alt="User Image" className="w-6 h-6" />
                    <span className="px-2">{session?.user?.name}</span>
                </div>
            </div>

            {/* Dashboard Section */}
            {loading && <p>Loading dashboard data...</p>}
            {error && <p className="text-red-500">Error: {error}</p>}

            {data && (
                <div className="space-y-8">
                    {/* Orders Section */}
                    <div>
                        <h2 className="text-xl font-bold mb-4 border-b border-indigo-400 pb-2">
                            Orders
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-white p-6 rounded-lg shadow text-center">
                                <h3 className="text-md font-medium text-gray-500 mb-2">TODAY</h3>
                                <p className="text-2xl font-bold text-blue-600">{data.orders.today}</p>
                                <p className="text-xl font-light text-gray-500">
                                    {data.orders.today} Order per Day</p>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow text-center">
                                <h3 className="text-md font-medium text-gray-500 mb-2">THIS WEEK</h3>
                                <p className="text-2xl font-bold text-blue-600">{data.orders.week}</p>
                                <p className="text-xl font-light text-gray-500">
                                    {data.orders.week} Order per week</p>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow text-center">
                                <h3 className="text-md font-medium text-gray-500 mb-2">THIS MONTH</h3>
                                <p className="text-2xl font-bold text-blue-600">{data.orders.month}</p>
                                <p className="text-xl font-light text-gray-500">
                                    {data.orders.month} Order per month </p>
                            </div>
                        </div>
                    </div>

                    {/* Revenue Section */}
                    <div>
                        <h2 className="text-xl font-bold mb-4 border-b border-indigo-400 pb-2">
                            Revenue
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-white p-6 rounded-lg shadow text-center">
                                <h3 className="text-md font-medium text-gray-500 mb-2">Today</h3>
                                <p className="text-2xl font-bold text-green-600">
                                    ${data.revenue.today.toFixed(2)}
                                </p>
                                <p className="text-xl font-light text-gray-500">sallery per day </p>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow text-center">
                                <h3 className="text-md font-medium text-gray-500 mb-2">This Week</h3>
                                <p className="text-2xl font-bold text-green-600">
                                    ${data.revenue.week.toFixed(2)}
                                </p>
                                <p className="text-xl font-light text-gray-500">sallery per week </p>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow text-center">
                                <h3 className="text-md font-medium text-gray-500 mb-2">This Month</h3>
                                <p className="text-2xl font-bold text-green-600">
                                    ${data.revenue.month.toFixed(2)}
                                </p>
                                <p className="text-xl font-light text-gray-500">sallery per month </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </Layout>
    );
}
