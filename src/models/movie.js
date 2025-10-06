import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },

        caption: {
            type: String,
            required: true,
        },

        image: {
            type: String,
            required: true,
        },

        rating: {
            type:Number , 
            required: true,
            min: 1,
            max: 5,
        },

        user:{
            type: mongoose.Schema.Types.ObjectId , 
        },
    },
    {timestamps: true}
);

const Movie = mongoose.model("Movie" , movieSchema);

export default Movie;