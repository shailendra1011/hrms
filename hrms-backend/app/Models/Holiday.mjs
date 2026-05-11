import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const HolidaySchema =
  mongoose.Schema(
    {
      holidayName: {
        type: String,
        required: true,
      },

      holidayDate: {
        type: Date,
        required: true,
      },

      holidayType: {
        type: String,
        enum: [
          "Public Holiday",
          "Optional Holiday",
        ],
        required: false,
      },

      description: {
        type: String,
        required: false,
      },
    },

    {
      timestamps: true,
    }
  );

HolidaySchema.plugin(
  mongoosePaginate
);

const Holiday = mongoose.model(
  "holidays",
  HolidaySchema
);

export { Holiday };