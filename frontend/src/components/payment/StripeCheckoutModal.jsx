import React, { useMemo, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

const stripePromiseCache = new Map();
const getStripePromise = (pk) => {
  if (!pk || !pk.startsWith("pk_")) return null;
  if (!stripePromiseCache.has(pk)) {
    stripePromiseCache.set(pk, loadStripe(pk));
  }
  return stripePromiseCache.get(pk);
};

// Luhn check for realistic card validation in sandbox fallback
const isValidLuhn = (numStr) => {
  const digits = numStr.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = parseInt(digits[i], 10);
    if (shouldDouble) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
};

const detectCardBrand = (digits) => {
  if (/^4/.test(digits)) return "VISA";
  if (/^5[1-5]|^2[2-7]/.test(digits)) return "MASTERCARD";
  if (/^3[47]/.test(digits)) return "AMEX";
  if (/^6(?:011|5)/.test(digits)) return "RUPAY";
  return "CARD";
};

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "15px",
      color: "#1f2d27",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
      "::placeholder": {
        color: "#9aa49f",
      },
    },
    invalid: {
      color: "#dc2626",
      iconColor: "#dc2626",
    },
  },
  hidePostalCode: true,
};

const LiveStripeCardForm = ({
  displayAmount,
  user,
  loading,
  error,
  orderData,
  onCancel,
  onPaymentSuccess,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [cardholderName, setCardholderName] = useState(user?.name || "");
  const [cardError, setCardError] = useState("");
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCardError("");

    if (!stripe || !elements) {
      setCardError("Stripe is still loading. Please wait a moment.");
      return;
    }
    if (!cardholderName.trim()) {
      setCardError("Please enter the cardholder name.");
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) return;

    try {
      setProcessing(true);
      const { error: stripeErr, paymentIntent } = await stripe.confirmCardPayment(
        orderData.clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: cardholderName.trim(),
              email: user?.email || undefined,
            },
          },
        }
      );

      if (stripeErr) {
        setCardError(stripeErr.message || "Payment authorization failed.");
        return;
      }

      if (paymentIntent && paymentIntent.status === "succeeded") {
        await onPaymentSuccess(paymentIntent.id);
      } else {
        setCardError(`Unexpected payment status: ${paymentIntent?.status || "unknown"}`);
      }
    } catch (err) {
      setCardError(err?.message || "Could not process Stripe payment.");
    } finally {
      setProcessing(false);
    }
  };

  const isBusy = processing || loading;

  return (
    <form onSubmit={handleSubmit} className="stripe-card-form">
      <div className="stripe-mode-banner live">
        <span className="material-symbols-outlined fs-6">verified_user</span>
        <span>Live Stripe Checkout · Enter your card details below</span>
      </div>

      <div className="stripe-field-group">
        <label className="stripe-label">Cardholder Name</label>
        <input
          type="text"
          className="stripe-input"
          placeholder="Name on card"
          value={cardholderName}
          onChange={(e) => setCardholderName(e.target.value)}
          required
          disabled={isBusy}
        />
      </div>

      <div className="stripe-field-group">
        <label className="stripe-label">Card Details</label>
        <div className="stripe-card-element-box">
          <CardElement options={CARD_ELEMENT_OPTIONS} />
        </div>
      </div>

      {(cardError || error) && (
        <div className="stripe-error-alert">
          <span className="material-symbols-outlined fs-6">error</span>
          <span>{cardError || error}</span>
        </div>
      )}

      <div className="gateway-actions">
        <button
          type="button"
          onClick={onCancel}
          className="cancel-btn"
          disabled={isBusy}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="confirm-btn"
          disabled={isBusy || !stripe}
        >
          {isBusy ? (
            <>
              <span className="spinner"></span>
              Authorizing Payment...
            </>
          ) : (
            <>
              <span className="material-symbols-outlined">lock</span>
              Pay ₹{displayAmount.toLocaleString("en-IN")}
            </>
          )}
        </button>
      </div>
    </form>
  );
};

const SandboxStripeCardForm = ({
  displayAmount,
  user,
  loading,
  error,
  onCancel,
  onPaymentSuccess,
}) => {
  const [cardholderName, setCardholderName] = useState(user?.name || "");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardError, setCardError] = useState("");
  const [processing, setProcessing] = useState(false);

  const digits = cardNumber.replace(/\D/g, "");
  const brand = detectCardBrand(digits);

  const handleCardNumberChange = (e) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 16);
    const formatted = raw.replace(/(.{4})/g, "$1 ").trim();
    setCardNumber(formatted);
    setCardError("");
  };

  const handleExpiryChange = (e) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 4);
    const formatted = raw.length >= 3 ? `${raw.slice(0, 2)}/${raw.slice(2)}` : raw;
    setExpiry(formatted);
    setCardError("");
  };

  const handleCvcChange = (e) => {
    setCvc(e.target.value.replace(/\D/g, "").slice(0, 4));
    setCardError("");
  };

  const fillTestCard = (number) => {
    setCardholderName(user?.name || "Avanya Guest");
    setCardNumber(number.replace(/(.{4})/g, "$1 ").trim());
    setExpiry("12/28");
    setCvc("424");
    setCardError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCardError("");

    if (!cardholderName.trim()) {
      setCardError("Please enter the cardholder name.");
      return;
    }

    if (digits === "4000000000000002") {
      setProcessing(true);
      await new Promise((r) => setTimeout(r, 650));
      setProcessing(false);
      setCardError("Your card was declined (Stripe test error: card_declined).");
      return;
    }

    if (!isValidLuhn(digits)) {
      setCardError("Your card number is invalid. Try Stripe test card 4242 4242 4242 4242.");
      return;
    }

    const expMatch = expiry.match(/^(\d{2})\/(\d{2})$/);
    if (!expMatch) {
      setCardError("Enter a valid expiry date in MM/YY format.");
      return;
    }

    const month = parseInt(expMatch[1], 10);
    const year = 2000 + parseInt(expMatch[2], 10);
    const now = new Date();
    const expDate = new Date(year, month, 0, 23, 59, 59);
    if (month < 1 || month > 12 || expDate < now) {
      setCardError("Your card's expiration date is invalid or expired.");
      return;
    }

    if (cvc.length < 3) {
      setCardError("Your card's security code (CVC) is incomplete.");
      return;
    }

    try {
      setProcessing(true);
      await new Promise((r) => setTimeout(r, 750));
      await onPaymentSuccess(`pi_test_${Date.now()}`);
    } catch (err) {
      setCardError(err?.message || "Payment authorization failed.");
    } finally {
      setProcessing(false);
    }
  };

  const isBusy = processing || loading;

  return (
    <form onSubmit={handleSubmit} className="stripe-card-form">
      <div className="stripe-mode-banner sandbox">
        <span className="material-symbols-outlined fs-6">credit_card</span>
        <span>Stripe Test Mode · Card input required (no auto-pay)</span>
      </div>

      <div className="stripe-test-chips">
        <span className="text-muted small">Quick test cards:</span>
        <button
          type="button"
          className="stripe-chip-btn success"
          onClick={() => fillTestCard("4242424242424242")}
          disabled={isBusy}
        >
          Fill Visa 4242
        </button>
        <button
          type="button"
          className="stripe-chip-btn danger"
          onClick={() => fillTestCard("4000000000000002")}
          disabled={isBusy}
        >
          Test Decline
        </button>
      </div>

      <div className="stripe-field-group">
        <label className="stripe-label">Cardholder Name</label>
        <input
          type="text"
          className="stripe-input"
          placeholder="Name on card"
          value={cardholderName}
          onChange={(e) => setCardholderName(e.target.value)}
          required
          disabled={isBusy}
        />
      </div>

      <div className="stripe-field-group">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <label className="stripe-label mb-0">Card Number</label>
          {digits.length > 0 && <span className="stripe-brand-pill">{brand}</span>}
        </div>
        <input
          type="text"
          inputMode="numeric"
          className="stripe-input"
          placeholder="4242 4242 4242 4242"
          value={cardNumber}
          onChange={handleCardNumberChange}
          required
          disabled={isBusy}
        />
      </div>

      <div className="stripe-split-row">
        <div className="stripe-field-group">
          <label className="stripe-label">Expiry (MM/YY)</label>
          <input
            type="text"
            inputMode="numeric"
            className="stripe-input"
            placeholder="12/28"
            value={expiry}
            onChange={handleExpiryChange}
            required
            disabled={isBusy}
          />
        </div>

        <div className="stripe-field-group">
          <label className="stripe-label">CVC</label>
          <input
            type="password"
            inputMode="numeric"
            className="stripe-input"
            placeholder="424"
            value={cvc}
            onChange={handleCvcChange}
            required
            disabled={isBusy}
          />
        </div>
      </div>

      {(cardError || error) && (
        <div className="stripe-error-alert">
          <span className="material-symbols-outlined fs-6">error</span>
          <span>{cardError || error}</span>
        </div>
      )}

      <div className="gateway-actions">
        <button
          type="button"
          onClick={onCancel}
          className="cancel-btn"
          disabled={isBusy}
        >
          Cancel
        </button>
        <button type="submit" className="confirm-btn" disabled={isBusy}>
          {isBusy ? (
            <>
              <span className="spinner"></span>
              Authorizing with Stripe...
            </>
          ) : (
            <>
              <span className="material-symbols-outlined">lock</span>
              Pay ₹{displayAmount.toLocaleString("en-IN")}
            </>
          )}
        </button>
      </div>
    </form>
  );
};

const StripeCheckoutModal = ({
  orderData,
  displayAmount,
  propertyName,
  checkinDate,
  checkoutDate,
  nights,
  guests,
  appliedCoupon,
  user,
  publishableKey,
  loading,
  error,
  onCancel,
  onPaymentSuccess,
}) => {
  const stripePromise = useMemo(
    () => getStripePromise(publishableKey),
    [publishableKey]
  );

  const useLiveStripe = Boolean(stripePromise && orderData?.clientSecret);

  return (
    <div className="payment-gateway-overlay">
      <div className="payment-gateway-modal">
        <div className="gateway-header">
          <div className="gateway-logo">
            <h2>
              <span className="material-symbols-outlined">payments</span>
              AVANYA × Stripe
            </h2>
            <span>Order #{String(orderData.orderId || "").slice(-12)}</span>
          </div>
          <div className="secure-badge">
            <span className="material-symbols-outlined">lock</span>
            <span>Powered by Stripe</span>
          </div>
        </div>

        <div className="gateway-content">
          <div className="merchant-info">
            <h3>
              Pay <strong>₹{displayAmount.toLocaleString("en-IN")}</strong> for{" "}
              <strong>{propertyName}</strong>
            </h3>
            <p>
              {checkinDate} → {checkoutDate} ({nights} night{nights > 1 ? "s" : ""},{" "}
              {guests} guest{guests > 1 ? "s" : ""})
              {appliedCoupon ? ` • ${appliedCoupon.code} applied` : ""}
            </p>
          </div>

          {useLiveStripe ? (
            <Elements
              stripe={stripePromise}
              options={{ clientSecret: orderData.clientSecret }}
            >
              <LiveStripeCardForm
                displayAmount={displayAmount}
                user={user}
                loading={loading}
                error={error}
                orderData={orderData}
                onCancel={onCancel}
                onPaymentSuccess={onPaymentSuccess}
              />
            </Elements>
          ) : (
            <SandboxStripeCardForm
              displayAmount={displayAmount}
              user={user}
              loading={loading}
              error={error}
              onCancel={onCancel}
              onPaymentSuccess={onPaymentSuccess}
            />
          )}

          <div className="security-info">
            <p>
              <span className="material-symbols-outlined">verified_user</span>
              {useLiveStripe
                ? "Encrypted 256-bit PCI-DSS Stripe Elements checkout."
                : "Stripe card validation enabled. Add pk_test/sk_test keys to connect live Stripe API."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StripeCheckoutModal;
