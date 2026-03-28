import { mongooseConnect } from "@/lib/mongoose";
import { Product } from "@/models/Product";
import { isAdminRequest } from "@/lib/auth";
export default async function handle(req, res) {
    const { method } = req;

    try {
        await mongooseConnect();
        await isAdminRequest(req, res);

        if (method === "GET") {
            if (req.query?.id) {
                const product = await Product.findById(req.query.id);
                if (!product) return res.status(404).json({ error: "Product not found" });
                return res.json(product);
            } else {
                const products = await Product.find();
                return res.json(products);
            }
        }

        if (method === "POST") {
            const { title, description, price, images, category, properties } = req.body;

            if (!title || price == null) {
                return res.status(400).json({ error: "Title and price are required" });
            }

            const productDoc = await Product.create({
                title,
                description: description ?? "",
                price,
                images: Array.isArray(images) ? images : [],
                category: category || null,
                properties: Array.isArray(properties) ? properties : [],
            });
            return res.status(201).json(productDoc);
        }

        if (method === "PUT") {
            let { _id, title, description, price, images, category, properties } = req.body;
            if (!_id) {
                return res.status(400).json({ error: "_id is required for updating" });
            }
            if (!title || price == null) {
                return res.status(400).json({ error: "Title and price are required" });
            }

            // Normalize fields:
            description = description ?? "";
            category = category || null;
            images = Array.isArray(images) ? images : [];
            properties = typeof properties === 'object' && properties !== null ? properties : {};

            await Product.updateOne(
                { _id },
                { title, description, price, images, category, properties }
            );

            return res.json({ success: true });
        }

        if (method === "DELETE") {
            if (!req.query?.id) {
                return res.status(400).json({ error: "Product ID is required for deletion" });
            }
            await Product.deleteOne({ _id: req.query.id });
            return res.status(204).end(); // No content
        }

        // Method not allowed
        res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
        return res.status(405).end(`Method ${method} Not Allowed`);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Server error", details: error.message });
    }
}
