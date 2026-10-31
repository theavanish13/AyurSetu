"use client";

import React, { useState, useRef, useEffect } from "react";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";

const BOT_PATTERNS: [RegExp, string, [string, string][]][] = [
  [
    /licen[cs]e|mfg|loan|fssai/i,
    "We assist with manufacturing, loan licences, product classification and FSSAI supplement clearance.",
    [
      ["Licensing services", "/services"],
      ["Check your classification", "#classify"],
      ["Book a consultation", "/contact"],
    ],
  ],
  [
    /order|track|where is|shipping|dispatch/i,
    "You can track your retail order or regulatory application online.",
    [
      ["Track order", "#ordertrack"],
      ["Track licence application", "/services/track"],
    ],
  ],
  [
    /seller|manufacturer|list product|sell/i,
    "Verified AYUSH manufacturers can list products on our marketplace.",
    [
      ["Seller overview", "/manufacturers"],
      ["Apply as seller", "/manufacturers/register"],
      ["Track seller application", "/manufacturers/track"],
    ],
  ],
  [
    /distribut|wholesale|bulk|b2b|quote/i,
    "Registered distributors get wholesale pricing with verified batch testing.",
    [
      ["Distributors network", "#distributors"],
      ["Wholesale catalogue", "#distributors-catalogue"],
    ],
  ],
  [
    /class|drug|supplement|cosmetic/i,
    "We classify your product as an Ayurvedic drug, health supplement or cosmetic based on formulation and claims.",
    [
      ["Classification checker", "#classify"],
      ["Read the guide", "#article-classify"],
    ],
  ],
  [
    /return|refund|cancel/i,
    "Unopened products can be returned within 7 days of delivery. Statutory medicines may have restrictions.",
    [
      ["Returns policy", "#legal-shipping"],
      ["Contact support", "/contact"],
    ],
  ],
];

export function AssistantPanel() {
  const {
    isAssistantOpen,
    setAssistantOpen,
    chatMessages,
    addChatMessage,
  } = useAppStore();

  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [chatMessages, isTyping, isAssistantOpen]);

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    addChatMessage({ me: true, text: trimmed });
    setInputVal("");
    setIsTyping(true);

    setTimeout(() => {
      const match = BOT_PATTERNS.find(([r]) => r.test(trimmed));
      const reply = match
        ? {
            me: false,
            text: match[1],
            links: match[2],
          }
        : {
            me: false,
            text: "I couldn't match that exact query. Try one of these options, or contact our team for assistance.",
            links: [
              ["Licensing", "/services"],
              ["Orders", "#ordertrack"],
              ["Wholesale", "#distributors"],
            ] as [string, string][],
          };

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
                  {m.links.map(([t, href], lIdx) => (
                    <a
                      key={lIdx}
                      href={href}
                      onClick={() => setAssistantOpen(false)}
                    >
                      {t}
                    </a>
                  ))}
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

