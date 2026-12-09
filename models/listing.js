// const mongoose = require("mongoose");

// const listeningSchema = mongoose.Schema({
//     title: {
//         type:String,
//         required:true
//     },
//     description :{
//        type: String,

//     },
//     image: {
//     filename: String,
//     url: {
//         type: String,
//         set: (v) => v === "" 
//             ? "https://iso.500px.com/best-of-2015-top-10-best-selling-photos/"
//             : v
//     }
// },


//     price:Number,
//     location:String,
//     country:String,

// });

// const listing = mongoose.model("listing", listeningSchema);
// module.exports = listing;






const mongoose = require("mongoose");
const review = require("./review");
const Review = require("./review.js");

const listeningSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

image: [
    {
        filename: String,
        url: String
    }
   ],


    price: Number,
    location: String,
    country: String,

    reviews:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref: "review"
        }
    ],
    owner:{
         type:mongoose.Schema.Types.ObjectId,
        ref:"user",
    },

    geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  }
});

listeningSchema.post("findOneAndDelete", async(listing)=>{
    if(listing){
        await Review.deleteMany({_id: {$in: listing.reviews}}); 
    }
     
});

const listing = mongoose.model("listing", listeningSchema);

module.exports = listing;