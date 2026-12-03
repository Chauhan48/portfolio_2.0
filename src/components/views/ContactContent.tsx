"use client";

import React, { useRef, useEffect } from "react";

interface ContactContentProps {
  senderInput: string;
  onSenderChange: (val: string) => void;
  messageBuffer: string;
  onMessageChange: (val: string) => void;
  lastKeyBadge?: string;
  onClearBuffer: () => void;
  onTransmit: () => void;
  isTransmitting?: boolean;
  transmitSuccess?: boolean;
  transmitError?: string | null;
  isMobile?: boolean;
}

export function ContactContent({
  senderInput,
  onSenderChange,
  messageBuffer,
  onMessageChange,
  lastKeyBadge = "NONE",
  onClearBuffer,
  onTransmit,
  isTransmitting = false,
  transmitSuccess = false,
  transmitError = null,
  isMobile = false,
}: ContactContentProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll textarea to bottom as keystrokes are received
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
    }
  }, [messageBuffer]);

  if (isMobile) {
    return (
      <div className="space-y-2.5 font-mono text-[11px]">
        <div className="space-y-2">
          <div>
            <label className="block text-[10px] text-amber mb-0.5">
              &gt; SENDER (EMAIL / NAME):
            </label>
            <input
              type="text"
              value={senderInput}
              onChange={(e) => onSenderChange(e.target.value)}
              placeholder="e.g. recruiter@company.com"
              className="w-full bg-[#080A08] border border-phosphor-green/50 text-phosphor-green px-2 py-1 text-[11px] focus:outline-none focus:border-phosphor-green focus:ring-1 focus:ring-phosphor-green"
            />
          </div>

          <div>
            <label className="block text-[10px] text-amber mb-0.5">
              &gt; MESSAGE PAYLOAD (TAP KEYBOARD BELOW):
            </label>
            <textarea
              ref={textareaRef}
              rows={3}
              value={messageBuffer}
              onChange={(e) => onMessageChange(e.target.value)}
              placeholder="Tap keys on the physical keyboard dock below..."
              className="w-full bg-[#080A08] border border-phosphor-green/50 text-phosphor-green p-2 text-[11px] focus:outline-none focus:border-phosphor-green focus:ring-1 focus:ring-phosphor-green resize-none retro-scroll"
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={onClearBuffer}
              className="px-2 py-1 border border-amber/50 text-amber text-[10px] hover:bg-amber/20 cursor-pointer transition-colors"
            >
              CLEAR
            </button>
            <button
              type="button"
              disabled={isTransmitting}
              onClick={onTransmit}
              className="px-3 py-1 bg-phosphor-green text-[#0A100A] font-bold text-[10px] active:scale-95 hover:bg-phosphor-green/90 cursor-pointer transition-all disabled:opacity-50"
            >
              {isTransmitting ? "TRANSMITTING..." : "TRANSMIT >"}
            </button>
          </div>

          {transmitSuccess && (
            <div className="text-[10px] text-phosphor-green border border-phosphor-green bg-phosphor-green/10 p-1.5 animate-pulse font-mono">
              &gt;&gt; SIGNAL DISPATCHED! Email delivered to chauhananshit48@gmail.com.
            </div>
          )}

          {transmitError && (
            <div className="text-[10px] text-red-400 border border-red-500/70 bg-red-950/30 p-1.5 font-mono">
              &gt;&gt; TRANSMISSION ERROR: {transmitError}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="font-body text-body-sm text-dark-on-surface space-y-4">
      <div className="border-b border-phosphor-green/30 pb-2 text-xs text-phosphor-green font-mono">
        <p>&gt; READY FOR TRANSMISSION TO: chauhananshit48@gmail.com</p>
        <p>&gt; Type via your physical keyboard or click the mechanical keys below!</p>
      </div>

      <div className="space-y-3 font-mono">
        <div>
          <label className="block text-xs text-amber mb-1">
            &gt; SENDER_NAME_OR_EMAIL:
          </label>
          <input
            type="text"
            value={senderInput}
            onChange={(e) => onSenderChange(e.target.value)}
            placeholder="e.g. Sarah Connor / recruiter@tech.io"
            className="w-full bg-[#080A08] border border-phosphor-green/50 text-phosphor-green px-3 py-1.5 text-xs focus:outline-none focus:border-phosphor-green focus:ring-1 focus:ring-phosphor-green"
          />
        </div>

        <div>
          <label className="block text-xs text-amber mb-1">
            &gt; TRANSMISSION_PAYLOAD (MESSAGE):
          </label>
          <div className="relative">
            <textarea
              ref={textareaRef}
              rows={4}
              value={messageBuffer}
              onChange={(e) => onMessageChange(e.target.value)}
              placeholder="Start typing... notice the keys light up on the keyboard dock below!"
              className="w-full bg-[#080A08] border border-phosphor-green/50 text-phosphor-green p-3 text-xs focus:outline-none focus:border-phosphor-green focus:ring-1 focus:ring-phosphor-green resize-none retro-scroll"
            />
            <div className="absolute right-2 bottom-2 text-xs text-amber font-mono bg-dark-surface/90 px-1.5 py-0.5 border border-amber/40 select-none">
              KEY: <span className="text-phosphor-green font-bold">{lastKeyBadge}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-2 flex items-center justify-between border-t border-phosphor-green/30">
        <div className="flex items-center gap-2 text-xs text-phosphor-green font-mono">
          <span className="inline-block w-2 h-2 bg-phosphor-green rounded-full animate-ping" />
          <span>BUFFER READY</span>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClearBuffer}
            className="px-3 py-1 border border-amber/50 text-amber text-xs hover:bg-amber/20 cursor-pointer transition-colors"
          >
            CLEAR_BUFFER
          </button>
          <button
            type="button"
            disabled={isTransmitting}
            onClick={onTransmit}
            className="px-4 py-1.5 bg-phosphor-green text-[#0A100A] font-bold text-xs hover:bg-phosphor-green/90 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
          >
            {isTransmitting ? "TRANSMITTING..." : "TRANSMIT_SIGNAL >"}
          </button>
        </div>
      </div>

      {transmitSuccess && (
        <div className="text-xs text-phosphor-green font-mono p-2.5 border border-phosphor-green bg-phosphor-green/10 animate-pulse">
          &gt;&gt; SIGNAL DISPATCHED SUCCESSFULLY! Email delivered to chauhananshit48@gmail.com.
        </div>
      )}

      {transmitError && (
        <div className="text-xs text-red-400 font-mono p-2.5 border border-red-500/70 bg-red-950/30">
          &gt;&gt; TRANSMISSION ERROR: {transmitError}
        </div>
      )}
    </div>
  );
}
