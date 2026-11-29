import { Property } from "../Models/propertyModel.js";
import { planTrip } from "../ai/tripPlanner.js";
import { generateDescription } from "../ai/generateDescription.js";

const createTripPlan = async (req, res) => {
  try {
    const { destination, budget, days, people, interests } = req.body;

    if (!destination || !budget || !days || !people) {
      return res.status(400).json({
        status: "fail",
        message: "Please fill in destination, budget, days, and people",
      });
    }

    const formattedInterests = Array.isArray(interests)
      ? interests
      : typeof interests === "string" && interests.trim()
      ? interests.split(",").map((s) => s.trim())
      : [];

    const plan = await planTrip({
      destination,
      budget: Number(budget),
      days: Number(days),
      people: Number(people),
      interests: formattedInterests,
    });

    const perNight = Number(budget) / Number(days);

    const searchRegex = new RegExp(destination.trim(), "i");

    const properties = await Property.find({
      $or: [
        { "address.city": searchRegex },
        { "address.state": searchRegex },
        { "address.area": searchRegex },
      ],
      price: { $lte: perNight > 0 ? perNight : 100000 },
      maximumGuest: { $gte: Number(people) },
    }).limit(6);

    res.status(200).json({
      status: "success",
      data: { plan, properties, perNight },
    });
  } catch (error) {
    console.error("Trip planning error:", error);
    res.status(500).json({
      status: "fail",
      message: error.message || "Could not create a trip plan, please try again",
    });
  }
};

const writeDescription = async (req, res) => {
  try {
    const description = await generateDescription(req.body);
    res.status(200).json({ status: "success", data: { description } });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Could not generate a description",
    });
  }
};

export { createTripPlan, writeDescription };