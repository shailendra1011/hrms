import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const EmployeeSchema = mongoose.Schema(
    {

        employee_code: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        first_name: {
            type: String,
            required: true,
            trim: true,
        },

        last_name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        phone: {
            type: String,
            required: true,
            trim: true,
        },

        alternate_phone: {
            type: String,
            required: false,
            trim: true,
        },

        profile_image: {
            type: String,
            required: false,
        },
        gender: {
            type: String,
            enum: [
                "Male",
                "Female",
                "Other",
            ],
            required: false,
        },

        marital_status: {
            type: String,
            enum: [
                "Single",
                "Married",
            ],
            required: false,
        },

        dob: {
            type: Date,
            required: false,
        },

        blood_group: {
            type: String,
            required: false,
        },

        joining_date: {
            type: Date,
            required: true,
        },

        relieving_date: {
            type: Date,
            required: false,
        },

        employment_type: {
            type: String,
            enum: [
                "Full-Time",
                "Part-Time",
                "Intern",
                "Contract",
            ],
            required: true,
        },

        work_mode: {
            type: String,
            enum: [
                "WFO",
                "WFH",
                "Hybrid",
            ],
            required: false,
        },

        designation: {
            type: String,
            required: true,
            trim: true,
        },

        department: {
            type: String,
            required: true,
            trim: true,
        },

        reporting_manager: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "employees",
            required: false,
        },

        role: {
            type: String,
            required: false,
        },

        current_address: {
            address: {
                type: String,
                required: false,
            },

            city: {
                type: String,
                required: false,
            },

            state: {
                type: String,
                required: false,
            },

            pincode: {
                type: String,
                required: false,
            },

            country: {
                type: String,
                required: false,
            },
        },

        permanent_address: {
            address: {
                type: String,
                required: false,
            },

            city: {
                type: String,
                required: false,
            },

            state: {
                type: String,
                required: false,
            },

            pincode: {
                type: String,
                required: false,
            },

            country: {
                type: String,
                required: false,
            },
        },

        emergency_contact: {
            name: {
                type: String,
                required: false,
            },

            relation: {
                type: String,
                required: false,
            },

            phone: {
                type: String,
                required: false,
            },
        },


        bank_details: {
            account_holder_name: {
                type: String,
                required: false,
            },

            account_number: {
                type: String,
                required: false,
            },

            ifsc_code: {
                type: String,
                required: false,
            },

            bank_name: {
                type: String,
                required: false,
            },

            branch_name: {
                type: String,
                required: false,
            },

            upi_id: {
                type: String,
                required: false,
            },
        },

        documents: [
            {
                document_name: {
                    type: String,
                    required: false,
                },

                document_type: {
                    type: String,
                    required: false,
                },

                document_url: {
                    type: String,
                    required: false,
                },
            },
        ],

        salary_details: {
            basic_salary: {
                type: Number,
                required: false,
            },

            hra: {
                type: Number,
                required: false,
            },

            allowances: {
                type: Number,
                required: false,
            },

            deductions: {
                type: Number,
                required: false,
            },

            net_salary: {
                type: Number,
                required: false,
            },
        },


        leave_balance: {
            casual_leave: {
                type: Number,
                default: 0,
            },

            sick_leave: {
                type: Number,
                default: 0,
            },

            earned_leave: {
                type: Number,
                default: 0,
            },
        },

        status: {
            type: String,
            enum: [
                "Active",
                "Inactive",
                "On Leave",
            ],
            default: "Active",
        },

        is_deleted: {
            type: Boolean,
            default: false,
        },

        company_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "companies",
            required: false,
        },
    },

    {
        timestamps: true,
    }
);

EmployeeSchema.plugin(
    mongoosePaginate
);

const Employee = mongoose.model(
    "employees",
    EmployeeSchema
);

export { Employee };