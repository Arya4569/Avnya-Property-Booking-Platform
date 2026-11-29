import slugify from 'slugify';
import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
    propertyName:{
        type: String,
        required:[true, "Please enter your property name"]
    },
    description:{
        type:String,
        required:[true, "Please add information about your property"]
    },
    extraInfo:{
        type:String,
        default:"checkin on time. good services."
    },
    propertyType:{
        type:String,
        enum:["House", "Flat", "Guest House", "Hotel", "Villa", "PG", "Hostel", "Farmhouse"],
        default:"House"
    },
        roomType:{
        type:String,
        enum:["Anytype", "Room", "Entire Home"],
        default:"Anytype"
    },

    maximumGuest:{
        type:Number ,
        required:[true, "Please give the maximum no of Guest that can oocupy"]
    },

    bedrooms:{
        type:Number,
        default:1
    },
    bathrooms:{
        type:Number,
        default:1
    },

    amenities:[
        {
            name:{
                type:String,
                required:true,
                enum:[
                    "Wifi",
                    "Kitchen",
                    "Ac",
                    "Washing Machine",
                    "Waching Machine",
                    "Tv",
                    "Pool",
                    "Free Parking",
                    "Breakfast",
                    "Pet Friendly",
                    "Gym",
                    "Balcony"
                ]
            },
            icon:{
                type:String,
                required:true
            }
        }
    ],
    images:{
        type:[
            {
                public_id:{
                    type:String
                },
                url:{
                    type:String,
                    required:true
                }
            }
        ],
        validate:{
            validator:function(arr){
                return arr.length >=6;
            },
            message: "The images must contain atleast 6 images"
        }
    },
    price:{
        type:Number,
        required:[true,"please enter the price per night value"],
        default:500
    },
    address:{
        area:String,
        city:String,
        state:String,
        pincode:Number
    },

    rating:{
        type:Number,
        default:0,
        min:0,
        max:5
    },
    reviewCount:{
        type:Number,
        default:0
    },
    isActive:{
        type:Boolean,
        default:true
    },

    //
    currentBookings:[
           {
            bookingId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Booking"
            },
            fromDate:{
                type:Date
            },
            toDate:{
                 type:Date,
            },
            userId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"User"
            }
           }
    ],

    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    slug:String,
    checkInTime:{type:String,default:"11:00"},
    checkOutTime:{type:String,default:"13:00"},
    location: {
        lat: { type: Number },
        lng: { type: Number }
    },
    verificationStatus: {
        type: String,
        enum: ["pending", "verified", "rejected"],
        default: "verified"
    },
    deal: {
        tag: { type: String },
        discountPercent: { type: Number, default: 0 },
        isActive: { type: Boolean, default: false }
    },
    blockedDates: [
        {
            fromDate: { type: Date, required: true },
            toDate: { type: Date, required: true },
            reason: { type: String, default: "Host unavailable" }
        }
    ],
    nearbyPlaces: [
        {
            name: { type: String, required: true },
            category: { type: String, enum: ["restaurant", "hospital", "store", "transport", "attraction"], required: true },
            distance: { type: String, required: true }
        }
    ],
    cancellationPolicy: {
        type: String,
        default: "Flexible: Full refund up to 48 hours before check-in"
    }
}, { timestamps: true })

propertySchema.pre("save", function(next){
    this.slug =slugify(this.propertyName,{lower:true});
    next();
})

propertySchema.pre("save", function(next){
    if (this.address && this.address.city) {
      this.address.city = this.address.city.toLowerCase().replaceAll(" ","");
    }
    next();
})

// const Property = mongoose.model("Property", propertySchema);
const Property = mongoose.models.Property ||  mongoose.model("Property", propertySchema);
export{Property};