
import { Validator } from 'node-input-validator';
import { success, failed, customValidationFailed, validationFailedRes, customFailedMessage } from "../../Helper/response.mjs";
import { fileUpload } from "../../Helper/util.mjs";
import logger from '../../Helper/logger.mjs';
import mongoose from 'mongoose';
import { Employee } from "../../Models/Employee.mjs";


export class EmployeeController {

    // CREATE & UPDATE EMPLOYEE
    static async addEditEmployee(req, res) {
        try {

            const rules = {
                employee_code: "required|string",
                first_name: "required|string",
                last_name: "required|string",
                email: "required|email",
                phone: "required|string",
                joining_date: "required",
                employment_type: "required|string",
                designation: "required|string",
                department: "required|string",
            };

            const valid = new Validator(req.body, rules);

            const matched = await valid.check();

            if (!matched) {
                return validationFailedRes(res, valid);
            }

            // check duplicate email
            const emailFilter = {
                email: req.body.email.toLowerCase(),
                is_deleted: false,
            };

            // check duplicate employee code
            const codeFilter = {
                employee_code: req.body.employee_code,
                is_deleted: false,
            };

            // exclude current employee in update
            if (req.body.employee_id) {
                emailFilter._id = {
                    $ne: new mongoose.Types.ObjectId(req.body.employee_id),
                };

                codeFilter._id = {
                    $ne: new mongoose.Types.ObjectId(req.body.employee_id),
                };
            }

            const emailExists = await Employee.findOne(emailFilter);

            if (emailExists) {
                return customValidationFailed(
                    res,
                    "Email already exists",
                    400
                );
            }

            const codeExists = await Employee.findOne(codeFilter);

            if (codeExists) {
                return customValidationFailed(
                    res,
                    "Employee code already exists",
                    400
                );
            }

            const data = {
                employee_code: req.body.employee_code,
                first_name: req.body.first_name,
                last_name: req.body.last_name,
                email: req.body.email,
                phone: req.body.phone,
                alternate_phone: req.body.alternate_phone,
                profile_image: req.body.profile_image,
                gender: req.body.gender,
                marital_status: req.body.marital_status,
                dob: req.body.dob,
                blood_group: req.body.blood_group,
                joining_date: req.body.joining_date,
                relieving_date: req.body.relieving_date,
                employment_type: req.body.employment_type,
                work_mode: req.body.work_mode,
                designation: req.body.designation,
                department: req.body.department,
                reporting_manager: req.body.reporting_manager,
                role: req.body.role,

                current_address: req.body.current_address,

                permanent_address: req.body.permanent_address,

                emergency_contact: req.body.emergency_contact,

                bank_details: req.body.bank_details,

                documents: req.body.documents,

                salary_details: req.body.salary_details,

                leave_balance: req.body.leave_balance,

                status: req.body.status || "Active",

            };

            // UPDATE
            if (req.body.employee_id) {

                const filter = {
                    _id: new mongoose.Types.ObjectId(req.body.employee_id),
                    is_deleted: false,
                };

                const existingEmployee = await Employee.findOne(filter);

                if (!existingEmployee) {
                    return customValidationFailed(
                        res,
                        "Employee not found",
                        404
                    );
                }

                await Employee.findOneAndUpdate(filter, data, {
                    new: true,
                });

                return success(
                    res,
                    "Employee updated successfully!"
                );
            }

            // CREATE
            await Employee.create(data);

            return success(
                res,
                "Employee created successfully!"
            );

        } catch (error) {
            return failed(res, {}, error.message, 400);
        }
    }


    // DELETE EMPLOYEE (SOFT DELETE)
    static async deleteEmployee(req, res) {
        try {

            const valid = new Validator(req.body, {
                employee_id: "required|string",
            });

            const matched = await valid.check();

            if (!matched) {
                return validationFailedRes(res, valid);
            }

            const filter = {
                _id: new mongoose.Types.ObjectId(req.body.employee_id),
                is_deleted: false,
            };

            const employee = await Employee.findOne(filter);

            if (!employee) {
                return customValidationFailed(
                    res,
                    "Employee not found",
                    404
                );
            }

            await Employee.findOneAndUpdate(filter, {
                is_deleted: true,
                status: "Inactive",
            });

            return success(
                res,
                "Employee deleted successfully!"
            );

        } catch (error) {
            return failed(res, {}, error.message, 400);
        }
    }

    static async getEmployees(req, res) {
        try {

            let {
                page = 1,
                limit = 10,
                search = "",
                department = "All",
            } = req.query;

            page = parseInt(page);
            limit = parseInt(limit);

            const filter = {
                is_deleted: false,
            };

            // SEARCH FILTER
            if (search) {

                filter.$or = [
                    {
                        first_name: {
                            $regex: search,
                            $options: "i",
                        },
                    },
                    {
                        last_name: {
                            $regex: search,
                            $options: "i",
                        },
                    },
                    {
                        email: {
                            $regex: search,
                            $options: "i",
                        },
                    },
                    {
                        employee_code: {
                            $regex: search,
                            $options: "i",
                        },
                    },
                    {
                        designation: {
                            $regex: search,
                            $options: "i",
                        },
                    },
                    {
                        department: {
                            $regex: search,
                            $options: "i",
                        },
                    },
                ];
            }

            // DEPARTMENT FILTER
            // IF "All" THEN SHOW ALL RECORDS
            if (
                department &&
                department !== "All"
            ) {
                filter.department = department;
            }

            // TOTAL RECORDS
            const totalRecords =
                await Employee.countDocuments(filter);

            // EMPLOYEE LIST
            const employees = await Employee.find(
                filter,
                {
                    _id: 1,
                    employee_code: 1,
                    first_name: 1,
                    last_name: 1,
                    email: 1,
                    phone: 1,
                    joining_date: 1,
                    department: 1,
                }
            )
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit);

            return success(
                res,
                "Employees fetched successfully!",
                {
                    pagination: {
                        current_page: page,
                        per_page: limit,
                        total_records: totalRecords,
                        total_pages: Math.ceil(
                            totalRecords / limit
                        ),
                    },

                    filters: {
                        search,
                        department,
                    },

                    employees,
                }
            );

        } catch (error) {

            logger.error(error);

            return failed(
                res,
                {},
                error.message,
                400
            );
        }
    }
}