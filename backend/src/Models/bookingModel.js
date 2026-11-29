import mongoose from "mongoose";


const bookingSchema = new mongoose.Schema(
    {
      property:{
        type: mongoose.Schema.ObjectId,
        ref: "Property",
        required:[true,"Booking must belong to a Property"]
      },

      user:{
         type: mongoose.Schema.ObjectId,
        ref: "User",
        required:[true,"Booking must belong to a User"]
      },

      price:{
        type:Number,
        required:[true,"Booking must have price"]
      },

      createdAt:{
        type:Date,
        default:Date.now()
      },
      paid:{
        type:Boolean,
        default:true
      },
      status:{
        type:String,
        enum:["confirmed","cancelled","completed"],
        default:"confirmed"
      },
      paymentId:{
        type:String
      },
      fromDate:{
        type:Date
      },
      toDate:{
       type:Date,
      },
      guests:{
        type:Number
      },
      numberOfnights:{
        type:Number
      },
      originalPrice:{
        type:Number
      },
      discount:{
        type:Number,
        default:0
      },
      couponCode:{
        type:String
      },
      cleaningFee:{
        type:Number,
        default:0
      },
      serviceFee:{
        type:Number,
        default:0
      },
      taxes:{
        type:Number,
        default:0
      },
      invoiceNumber:{
        type:String,
        unique:true,
        sparse:true
      }
    },
    
    {timestamps:true}
);


bookingSchema.pre(/^find/, function(){
    this.populate("user");

        this.populate({
        path:"property",
        select:  "maximumGuest images propertyName address price"
    });
 
})

const Booking = mongoose.model("Booking", bookingSchema);

export {Booking};