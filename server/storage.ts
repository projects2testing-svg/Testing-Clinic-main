import mongoose from "mongoose";
import type { InsertInquiry, Inquiry } from "@shared/schema";

/* =========================
   MongoDB Connection
========================= */

const MONGO_URI = process.env.MONGO_URI as string;

if (!MONGO_URI) {
  throw new Error("MONGO_URI must be set in environment variables");
}

export const connectMongo = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection failed", error);
    process.exit(1);
  }
};

/* =========================
   Inquiry Schema & Model
========================= */

const InquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

const InquiryModel =
  mongoose.models.Inquiry || mongoose.model("Inquiry", InquirySchema);

/* =========================
   Storage Interface
========================= */

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
}

/* =========================
   Mongo Storage Implementation
========================= */

export class MongoStorage implements IStorage {
  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const inquiry = await InquiryModel.create(insertInquiry);
    return inquiry.toObject() as Inquiry;
  }
}

/* =========================
   Export Storage Instance
========================= */

export const storage = new MongoStorage();
