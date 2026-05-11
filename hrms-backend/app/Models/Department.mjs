import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const DepartmentSchema =
    mongoose.Schema(
        {
            departmentName: {
                type: String,
                required: true,
            },

            departmentCode: {
                type: String,
                required: false,
            },

            status: {
                type: Boolean,
                default: true,
            },
        },

        {
            timestamps: true,
        }
    );

DepartmentSchema.plugin(
    mongoosePaginate
);

const Department =
    mongoose.model(
        "departments",
        DepartmentSchema
    );

export { Department };