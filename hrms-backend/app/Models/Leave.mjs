import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const LeaveSchema = mongoose.Schema(
  {

    employee_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "employees",
      required: true,
    },

    leave_type: {
      type: String,
      enum: [
        "Casual Leave",
        "Sick Leave",
        "Earned Leave",
        "Maternity Leave",
        "Paternity Leave",
        "Unpaid Leave",
      ],
      required: true,
    },

    from_date: {
      type: Date,
      required: true,
    },

    to_date: {
      type: Date,
      required: true,
    },

    total_days: {
      type: Number,
      required: true,
    },

    reason: {
      type: String,
      required: true,
    },

    attachment: {
      type: String,
      required: false,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Approved",
        "Rejected",
        "Cancelled",
      ],
      default: "Pending",
    },

    approved_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "employees",
      required: false,
    },

    rejection_reason: {
      type: String,
      required: false,
    },

    approved_at: {
      type: Date,
      required: false,
    },
  },

  {
    timestamps: true,
  }
);

LeaveSchema.plugin(
  mongoosePaginate
);

LeaveSchema.index({
  employee_id: 1,
  status: 1,
});

const Leave = mongoose.model(
  "leaves",
  LeaveSchema
);

export { Leave };