import React from "react";
import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiPackage } from "react-icons/fi";
import formatINR from "../../../lib/formatINR";
import orders from "../../../data/orders";


function OrderHistoryPage() {
  return (
    <main className="orderHistoryPage">
      <Link className="profileBackLink" href="/pages/Profile">
        <FiArrowLeft aria-hidden="true" />
        Back to profile
      </Link>

      <header className="orderHistoryHead">
        <div className="orderHistoryHeadingIcon">
          <FiPackage aria-hidden="true" />
        </div>
        <div>
          <span>Account</span>
          <h1>Your orders</h1>
          <p>Review your recent purchases and delivery progress.</p>
        </div>
        <span className="orderHistoryCount">{orders.length} sample orders</span>
      </header>

      <section className="orderHistoryList" aria-label="Recent orders">
        {orders.map((order) => (
          <article className="orderHistoryCard" key={order.id}>
            <div className="orderHistoryCardHead">
              <div>
                <span className="orderHistoryId">Order {order.id}</span>
                <time>{order.placed}</time>
              </div>
              <span className={`orderHistoryStatus ${order.statusClass}`}>
                {order.status}
              </span>
            </div>

            <div className="orderHistoryProduct">
              <img src={order.image} alt={order.title} />
              <div>
                <h2>{order.title}</h2>
                <p>{order.description}</p>
                <strong>{formatINR(order.price)}</strong>
              </div>
            </div>

            <div className="orderHistoryActions">
              <Link href={`/pages/Profile/OrderHistory/TrackOrder?order=${order.id}`}>
                Track order <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default OrderHistoryPage;
