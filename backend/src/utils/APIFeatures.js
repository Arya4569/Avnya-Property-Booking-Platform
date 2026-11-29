// ---- APIFeatures: builds the search query, 
// The listings page has filters, a search box and pages. Doing
// all that inside the controller would make it 100 lines long.
// So we keep it here, and the controller stays clean:
//     new APIFeatures(Property.find(), req.query)
//       .filter().search().paginate()
//
// A class is a blueprint. 'new' makes one copy to work with.
class APIFeatures {
  // constructor runs once, when we say 'new APIFeatures(...)'
  // query       = the unfinished mongoose search
  // queryString = what the user asked for (req.query), the
  //               part of the address after the ? mark
  constructor(query, queryString) {
    (this.query = query), (this.queryString = queryString);
  }

  // FILTER - the tick boxes: price, type, room, amenities
  filter() {
    // start empty, and add a rule only if the user asked for it
    let filterQuery = {};
    // ... makes a copy, so we never damage the original
    let queryObj = { ...this.queryString };

    // PRICE. Support minPrice, maxPrice, or both
    if (queryObj.minPrice || queryObj.maxPrice) {
      filterQuery.price = {};
      if (queryObj.minPrice) {
        filterQuery.price.$gte = Number(queryObj.minPrice);
      }
      if (queryObj.maxPrice) {
        if (String(queryObj.maxPrice).includes(">")) {
          // No upper limit
        } else {
          filterQuery.price.$lte = Number(queryObj.maxPrice);
        }
      }
    }

    // TYPE. It arrives as one string 'House,Flat' or array, so we normalize
    if (queryObj.propertyType) {
      let propertyTypeArray = (
        Array.isArray(queryObj.propertyType)
          ? queryObj.propertyType
          : queryObj.propertyType.split(",")
      ).map((value) => new RegExp(`^${value.trim()}$`, "i"));
      filterQuery.propertyType = { $in: propertyTypeArray };
    }

    // ROOM TYPE.
    if (queryObj.roomType) {
      filterQuery.roomType = new RegExp(`^${queryObj.roomType.trim()}$`, "i");
    }

    // AMENITIES. May arrive as one value or as a list, so we
    // force it into a list either way.
    if (queryObj.amenities) {
      const amenitiesArray = Array.isArray(queryObj.amenities)
        ? queryObj.amenities
        : [queryObj.amenities];

      filterQuery["amenities.name"] = { $all: amenitiesArray };
    }
    // add these rules to the search.
    this.query = this.query.find(filterQuery);
    return this;
  }

  // SEARCH - the box on top: city, guests, dates
  search() {
    let searchQuery = {};
    let queryObj = { ...this.queryString };

    // CITY / DESTINATION
    if (queryObj.city && queryObj.city.trim() !== "") {
      const clean = queryObj.city.toLowerCase().replaceAll(" ", "");
      const safeRegex = new RegExp(queryObj.city.trim(), "i");
      searchQuery = {
        $or: [
          { "address.city": clean },
          { "address.city": { $regex: safeRegex } },
          { "address.state": { $regex: safeRegex } },
          { "address.area": { $regex: safeRegex } },
          { propertyName: { $regex: safeRegex } },
        ],
      };
    }

    // GUESTS. The house must hold at least this many people.
    if (queryObj.guests) {
      searchQuery.maximumGuest = { $gte: Number(queryObj.guests) };
    }

    // DATES - the hardest part. We must hide houses that are
    // DATES - hide houses that are already booked on those days.
    if (queryObj.dateIn && queryObj.dateOut) {
      const parseDateSafe = (dStr) => {
        if (!dStr) return null;
        if (typeof dStr === "string" && dStr.includes("-")) {
          const parts = dStr.split("-");
          if (parts[0].length === 2 && parts[2]?.length === 4) {
            // DD-MM-YYYY -> YYYY-MM-DD
            return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
          }
        }
        const d = new Date(dStr);
        return isNaN(d.getTime()) ? null : d;
      };

      const inDate = parseDateSafe(queryObj.dateIn);
      const outDate = parseDateSafe(queryObj.dateOut);

      if (inDate && outDate) {
        searchQuery.$and = [
          {
            currentBookings: {
              $not: {
                $elemMatch: {
                  $or: [
                    {
                      fromDate: { $lt: outDate },
                      toDate: { $gt: inDate },
                    },
                    {
                      fromDate: { $lt: inDate },
                      toDate: { $gt: inDate },
                    },
                  ],
                },
              },
            },
          },
        ];
      }
    }

    // add these rules on top of the filter rules
    this.query = this.query.find(searchQuery);
    return this;
  }


  // SORT - let users pick the order
  sort() {
    const sortParam = this.queryString.sort;
    if (sortParam) {
      switch (sortParam) {
        case "price_asc":
          this.query = this.query.sort({ price: 1 });
          break;
        case "price_desc":
          this.query = this.query.sort({ price: -1 });
          break;
        case "rating":
          this.query = this.query.sort({ rating: -1 });
          break;
        case "reviews":
          this.query = this.query.sort({ reviewCount: -1 });
          break;
        case "newest":
          this.query = this.query.sort({ _id: -1 });
          break;
        default:
          this.query = this.query.sort({ _id: -1 });
      }
    }
    return this;
  }


  // PAGINATE - show 12 at a time, not 500 at once
  paginate() {
    // * 1 turns the text '2' into the number 2.
    // || 1 means: nothing sent, so start at page 1.
    let page = this.queryString.page * 1 || 1;
    // how many per page. 12 by default.
    let limit = this.queryString.limit * 1 || 12;
    // page 1 skips 0, page 2 skips 12, page 3 skips 24
    let skip = (page - 1) * limit;

    // skip that many, then take only 'limit' of them
    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}


// propertyController imports this to build the listings search
export { APIFeatures };
