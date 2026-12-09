const listing = require("../models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');

const MAP_TOKEN = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: MAP_TOKEN });

module.exports.index = async(req,res)=>{
    const allListings = await listing.find({});
    res.render("listings/index.ejs",{allListings});
}

module.exports.new = (req,res)=>{
    console.log(req.user)
   
    res.render("listings/new.ejs");
 }

 module.exports.create= async(req,res,next)=>{

    //use github repo  (https://github.com/mapbox/mapbox-sdk-js/blob/main/docs/services.md) start 
    let response = await geocodingClient.forwardGeocode({
      query:req.body.listing.location ,
      limit:1 ,
    })
    .send();

    console.log(response.body.features[0].geometry);
    
     // end 



    let url = req.file.path ; 
    let filename = req.file.filename;


      const newlisting = new listing (req.body.listing);
      newlisting.owner = req.user._id;

      newlisting.image = {url , filename};

      newlisting.geometry = response.body.features[0].geometry;

     let savedListing = await newlisting.save();
     console.log(savedListing);
     req.flash("success","new listing created");
    res.redirect("/listings");
    
           
     }


  module.exports.show = async(req,res)=>{
      let{id}= req.params;
      const Listing = await listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner"); 
      console.log(Listing);
      if(!Listing){
           req.flash("error","Listing you requested for does not exists!");
           res.redirect("/listings");
      }
      else{
           res.render("listings/show.ejs",{Listing})
      }
      console.log(listing);
     
  }   

//form to generate get request with this handler

module.exports.edit =  async (req, res) => {
  console.log(listing.image)
    let { id } = req.params;
    const Listing = await listing.findById(id);
    if(!Listing){
        req.flash("error" , "Page is not Exists");
        res.redirect("/listings");
    }else{
       let originalImageUrl = Listing.image[0].url;

         originalImageUrl = originalImageUrl.replace("/upload","/upload/h_300,w_360");

       res.render("listings/edit.ejs", { Listing , 
        originalImageUrl}); 
    }

    
}



module.exports.updateListing = async (req, res) => {
    let { id } = req.params;

     let response = await geocodingClient.forwardGeocode({
      query:req.body.listing.location ,
      limit:1 ,
    })
    .send();
    let Listing = await listing.findByIdAndUpdate(id,{...req.body.listing,  geometry: response.body.features[0].geometry},{ new: true });

   
    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;

        Listing.image = [{ url, filename }];
        await Listing.save();
    }

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};



module.exports.Destory = async (req, res) => {
    let { id } = req.params;

    let deletelisting = await listing.findByIdAndDelete(id, { ...req.body.listing });
console.log(deletelisting);

     req.flash("success","Listing Deleted!");
    res.redirect("/listings");
}