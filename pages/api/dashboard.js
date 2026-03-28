import { mongooseConnect } from '@/lib/mongoose';
import { Order } from '@/models/Order';

export default async function handler(req, res) {

    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        await mongooseConnect();

        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - now.getDay());
        startOfWeek.setHours(0, 0, 0, 0);
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        // Count orders which paided
        const ordersToday = await Order.countDocuments({
            paid: true,
            createdAt: { $gte: startOfDay },
        });
        const ordersWeek = await Order.countDocuments({
            paid: true,
            createdAt: { $gte: startOfWeek },
        });
        const ordersMonth = await Order.countDocuments({
            paid: true,
            createdAt: { $gte: startOfMonth },
        });

        // Get the vlaue of money per day,week,months
        async function getRevenue(startDate) {
            const result = await Order.aggregate([
                { $match: { paid: true, createdAt: { $gte: startDate } } },
                { $unwind: '$line_items' },
                {
                    $group: {
                        _id: null,
                        total: {
                            $sum: {
                                $multiply: [
                                    '$line_items.price_data.unit_amount',
                                    '$line_items.quantity'
                                ]
                            }
                        }
                    }
                }
            ]);
            return result.length > 0 ? result[0].total / 100 : 0;
        }

        const revenueToday = await getRevenue(startOfDay);
        const revenueWeek = await getRevenue(startOfWeek);
        const revenueMonth = await getRevenue(startOfMonth);

        res.status(200).json({
            orders: {
                today: ordersToday,
                week: ordersWeek,
                month: ordersMonth,
            },
            revenue: {
                today: revenueToday,
                week: revenueWeek,
                month: revenueMonth,
            },
        });
    } catch (error) {
        console.error('API error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}
