import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { compareActions } from "../../store/Compare/compare-slice";
import { useTranslation } from "../../utils/LanguageContext";
import "./Compare.css";

const CompareBar = ({ onOpenModal }) => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.compare);
  const { t } = useTranslation();

  if (!items || items.length === 0) return null;

  return (
    <div className="compare-bar-container shadow-2xl">
      <div className="compare-bar-content">
        <div className="compare-bar-left">
          <div className="compare-badge">
            <span className="material-symbols-outlined">compare_arrows</span>
            <span>
              {t("compare")} ({items.length}/4)
            </span>
          </div>
          <div className="compare-thumbnails">
            {items.map((prop) => (
              <div key={prop._id} className="compare-thumb-wrapper" title={prop.propertyName}>
                <img
                  src={prop.images?.[0]?.url || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6"}
                  alt={prop.propertyName}
                  className="compare-thumb-img"
                />
                <button
                  type="button"
                  className="compare-remove-btn"
                  onClick={() => dispatch(compareActions.removeFromCompare(prop._id))}
                  title="Remove"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="compare-bar-right">
          <button
            type="button"
            className="compare-clear-btn"
            onClick={() => dispatch(compareActions.clearCompare())}
          >
            {t("clearAll")}
          </button>
          <button
            type="button"
            className="compare-action-btn"
            disabled={items.length < 2}
            onClick={onOpenModal}
          >
            <span>{t("compareNow")}</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompareBar;
