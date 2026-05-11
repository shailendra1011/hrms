import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const AttendanceSchema = mongoose.Schema(
    {
        employee_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "employees",
            required: true,
        },

        attendance_date: {
            type: Date,
            required: true,
        },

        punch_in: {
            type: Date,
            required: false,
        },

        punch_out: {
            type: Date,
            required: false,
        },

        total_working_hours: {
            type: Number,
            default: 0,
        },


        late_by_minutes: {
            type: Number,
            default: 0,
        },

        early_exit_minutes: {
            type: Number,
            default: 0,
        },

        attendance_status: {
            type: String,
            enum: [
                "Present",
                "Absent",
                "Half Day",
                "Late",
                "Leave",
                "WFH",
            ],
            default: "Absent",
        },

        remarks: {
            type: String,
            required: false,
        },
    },

    {
        timestamps: true,
    }
);

AttendanceSchema.plugin(
    mongoosePaginate
);

AttendanceSchema.index({
    employee_id: 1,
    attendance_date: 1,
});

const Attendance = mongoose.model(
    "attendance",
    AttendanceSchema
);

export { Attendance };