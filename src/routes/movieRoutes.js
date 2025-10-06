import express from "express";
import cloudinary from "../lib/cloudinary.js";
const router = express.Router();
import Movie  from "../models/movie.js";
import protectRoute from "../middleware/auth.middleware.js";

router.post("/" ,protectRoute,async (req , res) => {
    try{
        const {title , caption , rating , image} = req.body;

        if(!image || !title || !caption ||!rating)
        {
           return res.status(400).json({message:"Please provide all feilds"});
        }

       const uploadResponse= await cloudinary.uploader.upload(image);
        const imageUrl = uploadResponse.secure_url
        const newMovie = new Movie ({
            title,
            caption , 
            rating , 
            image : imageUrl,
            user:req.user._id,
        })

        await newMovie.save()

        res.status(201).json(newMovie)
    }catch (error){

        console.log("Error creating  movie " , error);
        res.status(500).json({message: error.message});

    }
    
}) ;

//const response = await fetch("http://localhost:3000/api/movie?page=1&limit=5");

router.get("/" , protectRoute , async(req , res) => {
    try {
        const page = req.query.page || 1;
        const limit = req.query.limit || 5;
        const skip = (page-1)*limit;

        const movies = await Movie.find()
        .sort({createdAt: -1})
        .skip(skip)
        .limit(limit)
        .populate("user" , "username profileImage");

        const totalMovies = await Movie.countDocuments();


        res.send(
            {movies,
            currentPage: page,
            totalMovies: totalMovies,
            totalPages: Math.ceil(totalMovies/limit),

        });
    }catch(error) {
        console.log("Error getting movies" , error);
        res.status(500).json({message:"Internal server error"});
    }
})

router.get("/user" , protectRoute , async(req,res) => {
   try {
        const movies = (await Movie.find({user : req.user._id})).toSorted({createdAt: -1});
        res.json(movies);
   } catch (error) {
    console.error("get user books error:" , error.message);
    res.status(500).json({message:"server error"});
    
   }
});

router.delete("/:id" , protectRoute,async(req,res) => {
    try {

        const movie = await Movie.findById(req.params.id);
        if(!movie) return res.status(404).json({message:"Movie is not found"});
        if(movie.user.toString() !== req.user._id.toString())
            return res.status(401).json({message:"Unauthorized"});

        if(movie.image && movie.image.includes("cloudinary")) {
            try {
                const publicId = movie.image.split("/").pop().split(".")[0];
                await cloudinary.uploader.destroy(publicId);
            } catch (deleteError) {
                console.log("Errorr deleting image from cloudinary" , deleteError);
            }
        }

        await movie.deleteOne();

        res.json({message:"Movies deleted successfully"});
    } catch (error) {
        console.log("Errorr deleting movie" , error);
        res.status(500).json({message:"Internal server serror"});
    }

});
export default router;