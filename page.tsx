"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [messages, setMessages] = useState<string[]>([]);
  const [glitchText, setGlitchText] = useState("ACCESSING SYSTEM...");

  useEffect(() => {
    const fakeLogs = [
      "Connecting to 192.168.0.1...",
      "Bypassing firewall...",
      "Injecting payload...",
      "Access granted.",
      "Downloading data...",
      "ERROR: TRACE DETECTED",
      "IP Logged.",
      "Transferring files...",
      "SYSTEM OVERRIDE",
    ];

    let i = 0;
    const interval = setInterval(() => {
      setMessages((prev) => [...prev, fakeLogs[i % fakeLogs.length]]);
      i++;
    }, 800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&";
    const interval = setInterval(() => {
      let scrambled = "";
      for (let i = 0; i < 20; i++) {
        scrambled += chars[Math.floor(Math.random() * chars.length)];
      }
      setGlitchText(scrambled);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <main
      style={{
        backgroundColor: "black",
        color: "lime",
        fontFamily: "monospace",
        height: "100vh",
        padding: "20px",
        overflow: "hidden",
      }}
    >
      <h1 style={{ color: "red", fontSize: "2rem" }}>
        ⚠ SYSTEM BREACHED ⚠
      </h1>

      <p>{glitchText}</p>

      <div
        style={{
          marginTop: "20px",
          height: "60%",
          overflowY: "auto",
          border: "1px solid lime",
          padding: "10px",
        }}
      >
        {messages.map((msg, index) => (
          <div key={index}> {msg}</div>
        ))}
      </div>

      <marquee style={{ color: "red", marginTop: "20px" }}>
        YOU HAVE BEEN HACKED | DATA LEAK IN PROGRESS | DO NOT CLOSE THIS PAGE
      </marquee>
    </main>
  );
}