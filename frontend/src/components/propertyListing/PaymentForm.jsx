import React, { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { DatePicker, Space } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { setPaymentDetails } from "../../store/Payment/payment-slice";

const PaymentForm = ({
  price,
  propertyName,
  address,
  maximumGuest,
  propertyId,
  currentBookings = [],
}) => {
  const [calculatedPrice, setCalculatedPrice] = useState(0);
  const [nightsCount, setNightsCount] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { RangePicker } = DatePicker;
  const { isAuthenticated } = useSelector((state) => state.user);

  const isDateDisabled = (current) => {
    const today = moment().startOf("day");
    if (current && current.isBefore(today)) {
      return true;
    }

    return (currentBookings || []).some((booking) => {
      const startDate = moment(booking.fromDate).startOf("day");
      const endDate = moment(booking.toDate).startOf("day");
      const currentMoment = moment(current.toDate()).startOf("day");

      return (
        currentMoment.isSameOrAfter(startDate) &&
        currentMoment.isSameOrBefore(endDate)
      );
    });
  };

  const form = useForm({
    defaultValues: {
      dateRange: [],
      guests: "",
      name: "",
      phoneNumber: "",
    },
    onSubmit: async ({ value }) => {
      const [checkinDate, checkoutDate] = value.dateRange || [];
      const nights = checkinDate && checkoutDate
        ? moment(checkoutDate).diff(moment(checkinDate), "days")
        : 0;
      const { name, guests, phoneNumber } = value;

      if (name && guests && phoneNumber && checkinDate && checkoutDate && nights > 0) {
        await dispatch(
          setPaymentDetails({
            checkinDate,
            checkoutDate,
            nights,
            totalPrice: calculatedPrice || price * nights,
            propertyName,
            address,
            guests: Number(guests),
            name,
            phoneNumber,
          })
        );
        navigate(`/payment/${propertyId}`);
      } else {
        alert("Please select dates and fill in all details before reserving.");
      }
    },
  });

  return (
    <div className="form-container">
      <form
        className="payment-form"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <div className="price-pernight">
          ₹{price?.toLocaleString("en-IN")} <span>/ night</span>
        </div>

        <div className="payment-field">
          <form.Field name="dateRange">
            {(field) => (
              <div className="date">
                <div style={{ width: "100%" }}>
                  <label className="payment-labels">Check-in / Check-out</label>
                  <Space direction="vertical" size={12} style={{ width: "100%" }}>
                    <RangePicker
                      format="YYYY-MM-DD"
                      picker="date"
                      style={{ width: "100%", borderRadius: "8px" }}
                      disabledDate={isDateDisabled}
                      onChange={(value, dateString) => {
                        field.handleChange(dateString);
                        const [checkin, checkout] = dateString || [];
                        if (checkin && checkout) {
                          const numNights = moment(checkout, "YYYY-MM-DD").diff(
                            moment(checkin, "YYYY-MM-DD"),
                            "days"
                          );
                          const total = (price || 0) * numNights;
                          setCalculatedPrice(total);
                          setNightsCount(numNights);
                        } else {
                          setCalculatedPrice(0);
                          setNightsCount(0);
                        }
                      }}
                    />
                  </Space>
                </div>
              </div>
            )}
          </form.Field>

          <form.Field
            name="guests"
            validators={{
              onChange: ({ value }) =>
                value > 0 && value <= maximumGuest
                  ? undefined
                  : `Guests must be 1 - ${maximumGuest}`,
            }}
          >
            {(field) => (
              <div className="guest">
                <label className="payment-labels">Guests (Max: {maximumGuest || 2})</label>
                <input
                  type="number"
                  className="no-of-guest"
                  placeholder={`1 to ${maximumGuest || 2} guests`}
                  min="1"
                  max={maximumGuest || 10}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors && (
                  <p style={{ color: "var(--error, #ef4444)", fontSize: "0.8rem", marginTop: "0.25rem" }}>
                    {field.state.meta.errors}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <div className="name-phoneno">
            <form.Field name="name">
              {(field) => (
                <div>
                  <label className="payment-labels">Your Full Name</label>
                  <input
                    type="text"
                    className="full-name"
                    placeholder="Enter your name"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </div>
              )}
            </form.Field>

            <form.Field name="phoneNumber">
              {(field) => (
                <div>
                  <label className="payment-labels">Phone Number</label>
                  <input
                    type="tel"
                    className="phone-number"
                    placeholder="Mobile number"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </div>
              )}
            </form.Field>
          </div>
        </div>

        {nightsCount > 0 && calculatedPrice > 0 && (
          <div style={{ display: "flex", justifyContent: "space-between", padding: "0 0.5rem", fontSize: "0.95rem", color: "var(--text-secondary)" }}>
            <span>₹{price} × {nightsCount} night{nightsCount > 1 ? "s" : ""}</span>
            <strong>₹{calculatedPrice.toLocaleString("en-IN")}</strong>
          </div>
        )}

        <div className="book-place">
          {!isAuthenticated ? (
            <button type="button" onClick={() => navigate("/login")}>
              Login to Reserve
            </button>
          ) : (
            <button type="submit">
              {calculatedPrice > 0
                ? `Book this place • ₹${calculatedPrice.toLocaleString("en-IN")}`
                : "Select dates to book"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;
