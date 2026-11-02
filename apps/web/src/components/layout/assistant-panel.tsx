"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";

// Exact prototype pattern matchers and responses
const BOT: [RegExp, string, [string, string][]][] = [
  [
    /licen[cs]|manufactur|aushadhi|approval|loan/i,
    "Licensing support covers classification, document checklists, preparation and submission through the official process. Fees start at ₹2,999 for classification.",
    [
      ["Manufacturing licence", "/services/manufacturing-licence"],
      ["Classification checker", "/services/classification-checker"],
      ["Fee estimator", "/services#services-estimate"],
    ],
  ],
  [
    /track|order|deliver|shipment|parcel|awb/i,
    "You can track any order with its AS-ORD number. Licensing cases have a separate tracker.",
    [
      ["Track an order", "#ordertrack"],
      ["Track a licensing case", "/services/track"],
    ],
  ],
  [
    /sell|seller|list|vendor|onboard/i,
    "Register as a manufacturer, brand owner or approved distributor. Verification usually takes 2–3 working days, and the Starter plan is free.",
    [
      ["Become a seller", "/manufacturers"],
      ["Start registration", "/manufacturers/register"],
    ],
  ],
  [
    /distribut|wholesale|bulk|moq|quote|b2b/i,
    "Distributors can build a quote list from the wholesale catalogue and get supplier replies within 2 working days.",
    [
      ["Wholesale catalogue", "/distributors#catalogue"],
      ["Request a quote", "/distributors#quote"],
    ],
  ],
  [
    /fee|price|cost|charge|kitna|paisa/i,
    "Use the fee estimator for an instant indicative quote. Government fees are billed separately.",
    [
      ["Open fee estimator", "/services#services-estimate"],
      ["All services", "/services"],
    ],
  ],
  [
    /supplement|cosmetic|fssai|classif|category|drug/i,
    "Classification depends on formulation, intended use and claims. Try the free 4-question checker for an indicative answer.",
    [
      ["Classification checker", "/services/classification-checker"],
      ["Read the guide", "/services/product-classification"],
    ],
  ],
  [
    /return|refund|cancel|replace/i,
    "Unopened items can be returned within 7 days of delivery. You can start a return from My Account.",
    [
      ["My orders", "/account"],
      ["Returns policy", "/help/orders-returns"],
    ],
  ],
  [
    /human|call|talk|agent|consult|baat/i,
    "I can book you a free 20-minute call with a consultant.",
    [["Book a call", "book"]],
  ],
];

function botReply(q: string) {
  const m = BOT.find(([r]) => r.test(q));
  return m
    ? {
        me: false,
        text: m[1],
        links: m[2],
      }
    : {
        me: false,
        text: "I couldn’t match that. Try one of these, or book a call and a consultant will help.",
        links: [
          ["Licensing", "?licence"],
          ["Orders", "?track order"],
          ["Wholesale", "?wholesale"],
          ["Book a call", "book"],
        ] as [string, string][],
      };
}

export function AssistantPanel() {
  const {
    isAssistantOpen,
    setAssistantOpen,
    chatMessages,
    addChatMessage,
    setBookingTopic,
  } = useAppStore();

  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [chatMessages, isTyping, isAssistantOpen]);

  useEffect(() => {
    if (isAssistantOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isAssistantOpen]);

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    addChatMessage({ me: true, text: trimmed });
    setInputVal("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = botReply(trimmed);
      setIsTyping(false);
      addChatMessage(reply);
    }, 550);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <button
        className="as-btn"
        id="asBtn"
        aria-label="Open assistant"
        onClick={() => setAssistantOpen(!isAssistantOpen)}
      >
        <Icon name="chat" />
        <span>Need help?</span>
      </button>

      {/* Slide-in Assistant Panel */}
      <section
        className={`as-panel ${isAssistantOpen ? "show" : ""}`}
        id="asPanel"
        aria-label="AyurSetu assistant"
      >
        {/* Header */}
        <div className="as-head">
          <svg className="lg">
            <use href="#logo" />
          </svg>
          <div>
            <b>AyurSetu Assistant</b>
            <small>Automated answers · consultants Mon–Sat</small>
          </div>
          <button
            className="x"
            id="asClose"
            aria-label="Close assistant"
            onClick={() => setAssistantOpen(false)}
          >
            <Icon name="x" />
          </button>
        </div>

        {/* Chat Body */}
        <div className="as-body" id="asBody" ref={bodyRef}>
          {chatMessages.map((m, idx) => (
            <div className={`msg ${m.me ? "me" : ""}`} key={idx}>
              <p>{m.text}</p>
              {m.links && (
                <div className="msg-l">
                  {m.links.map(([t, h], lIdx) =>
                    h === "book" ? (
                      <button
                        key={lIdx}
                        type="button"
                        data-book="Assistant request"
                        onClick={() => {
                          setAssistantOpen(false);
                          setBookingTopic("Assistant request");
                        }}
                      >
                        {t}
                      </button>
                    ) : h[0] === "?" ? (
                      <button
                        key={lIdx}
                        type="button"
                        data-ask={h.slice(1)}
                        onClick={() => handleSend(h.slice(1))}
                      >
                        {t}
                      </button>
                    ) : (
                      <Link
                        key={lIdx}
                        href={h}
                        onClick={() => setAssistantOpen(false)}
                      >
                        {t} →
                      </Link>
                    )
                  )}
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="msg typing">
              <p>
                <i />
                <i />
                <i />
              </p>
            </div>
          )}
        </div>

        {/* Chat Input Form */}
        <form
          className="as-form"
          id="asForm"
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputVal);
          }}
        >
          <input
            id="asIn"
            ref={inputRef}
            placeholder="Ask about licences, orders, selling…"
            autoComplete="off"
            aria-label="Message"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
          />
          <button aria-label="Send" type="submit">
            <Icon name="arrow" />
          </button>
        </form>
        <div className="as-note">For guidance only. Not legal advice.</div>
      </section>
    </>
  );
}
