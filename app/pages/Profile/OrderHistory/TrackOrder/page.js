"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BsCheck2 } from "react-icons/bs";
import { FiArrowLeft } from "react-icons/fi";
import formatINR from "../../../../lib/formatINR";
import orders, { trackingSteps } from "../../../../data/orders";

function getStepState(index, stage) {
  const lastStage = trackingSteps.length - 1;
  if (stage === lastStage || index < stage) return "done";
  if (index === stage) return "current";
  return "pending";
}

function Page() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const orderId = new URLSearchParams(window.location.search).get("order");
    setOrder(orders.find((item) => item.id === orderId) || orders[0]);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  if (!order) {
    return (
      <div className="order-tracking">
        <div className="order-tracking-container">
          <p role="status">Loading order...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="order-tracking">
      <div className={`order-tracking-container trackTone-${order.statusClass}`}>
        <Link className="tracking-back-link" href="/pages/Profile/OrderHistory">
          <FiArrowLeft aria-hidden="true" /> Back to order history
        </Link>

        <h2 className="order-title">Order Tracking</h2>

        <div className="trackProduct">
          <img src={order.image} alt={order.title} />
          <div>
            <strong>{order.title}</strong>
            <span>{formatINR(order.price)}</span>
          </div>
        </div>

        <div className="trackSummary">
          <span className="trackSummaryItem">
            <small>Order number</small>
            <strong>#{order.id}</strong>
          </span>
          <span className="trackSummaryItem">
            <small>Status</small>
            <strong className="trackBadge">{order.status}</strong>
          </span>
        </div>

        <ol className="trackSteps" aria-label="Delivery progress">
          {trackingSteps.map((label, index) => {
            const state = getStepState(index, order.stage);
            return (
              <li
                key={label}
                className={`trackStep is-${state}`}
                aria-current={state === "current" ? "step" : undefined}
              >
                <span className="trackStepDot">
                  {state === "done" && <BsCheck2 aria-hidden="true" />}
                </span>
                <span className="trackStepLabel">{label}</span>
              </li>
            );
          })}
        </ol>

        <h3 className="trackSubtitle">Tracking history</h3>
        <ol className="trackTimeline">
          {order.events.map((event) => (
            <li className="trackEvent" key={event.title}>
              <div className="trackEventHead">
                <strong>{event.title}</strong>
                <time>{event.time}</time>
              </div>
              <p>{event.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default Page;
