import { Schema, model } from "mongoose";

const IssueSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    images: {
      type: Array,
      required: true,
    },
    status: {
      type: String,
      enum: ["open", "in_analysis", "resolved"],
      default: "open",
    },
    user: Object,
    upvotes: {
      type: Array,
      default: [],
    },
    comments: [
      {
        text: { type: String, required: true },
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        userName: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

const Issue = model("Issue", IssueSchema);

export default Issue;
