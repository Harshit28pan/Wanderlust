const mongoose = require("mongoose");
const Schema = mongoose.Schema ;
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema({
    email : {
        type : String ,
        required : true ,
    }
});

// ye hamare liye auotmatically username and password create kr dega alag se nhi likhna hai
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User" , userSchema);