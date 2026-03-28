import mongoose from "mongoose";

export async function mongooseConnect() {
    if (mongoose.connection.readyState === 1) {
        // Already connected
        return mongoose.connection.asPromise();
    } else {
        const uri = process.env.MONGODB_URI;
        const opts = {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        };
        const conn = await mongoose.connect(uri, opts);
        //console.log('Mongoose connected to:', conn.connection.db.databaseName);
        return conn;
    }
}
