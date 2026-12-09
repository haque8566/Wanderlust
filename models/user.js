const mongoose = require("mongoose");
const schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new schema({

     email:{
        type:String,
        require:true 
     }
});

userSchema.plugin(passportLocalMongoose);// this line is add for create saliting , hasihing, username all 
module.exports = mongoose.model("user", userSchema);