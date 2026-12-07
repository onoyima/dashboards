# dashboard-v10 — Full preview capture (2026-12-07)

Domain: "Codexr Glass" — dark glass **auth / OTP security admin center** (payments verified by 2FA, users & credentials, audit log, edge telemetry, OTP simulator, security keys). Starts at its own **sign-in screen**.

## Look
- Background near-black #08090d / #08090b; font Inter.
- Glass panels rgba(255,255,255,.04–.06) with 1px rgba(255,255,255,.12) borders; status tints at 15%: green #22c55e, amber #f59e0b, sky #38bdf8, violet #a78bfa.
- Sidebar groups "ADMIN CENTER MENU" (Overview, Analytics [Live badge], OTP Station, Users & Auth, Transactions) and "SYSTEM" (Security & Keys); profile "Super Administrator".
- Top bar: range Today / 7D / 30D / 1Y, Sign Out, New 2FA Rule.

## Sign-in screen (first screen)
Sliding double-panel auth card: Login (Username, Password, Forgot password?, Sign In →) ↔ Sign Up (Full Name, Work Email, Create Password, Create Account →); overlay panels "WELCOME BACK!" / "HELLO, FRIEND!"; also a "View Dashboard" shortcut. Sign Out returns here.

## Overview
KPIs Total Processed $128,430 (+14.6%), Active Users 42,890, OTP Success Rate 99.4% (34,120 verified), Auth Velocity 1.42s. Performance & Velocity Analytics (tabs Revenue / Users / Verifications, Jan–Oct). Verification Distribution donut (SMS OTP 54%, Biometric 28%, Authenticator 18%). Recent Verification Challenges table (All / Success / Pending / Failed): user + TX id, method, IP, status, time. Live Security Log feed.

## Analytics (Live)
KPIs Peak Auth TPS 1,840, Global Edge Latency 28.4 ms, Protocol Velocity 99.92%, Threat Interceptions 14,820 (0 breaches). Global Ingestion Velocity & Anomaly Waveform (24H/7D/30D, success vs mitigated attacks, live req/sec). Edge datacenter latency list (region, SLA, ms vs <50ms target). Auth protocol distribution (avg latency + %). Client platform breakdown. Top geographic hubs. Infrastructure cluster telemetry (CPU, cache hit, WS streamers, threat DB version).

## OTP Station
Live OTP Challenge Simulator (target mobile number, Send Test OTP Token); Telecom provider health list (latency, Optimal).

## Users & Auth
"Users & Credential Directory", + Invite New User. Table profile / role / primary 2FA method / status (Active, Pending 2FA, Suspended) / actions Reset 2FA, Logs.

## Transactions
"Transactions & Verification Audit Log", Download CSV Audit. Table TX id / user / amount / verification protocol / origin IP / status (Authorized, Challenged, Declined) / timestamp.

## Security & Keys
Production secret key (masked, Reveal, Copy) — use a fake placeholder; policy toggles (Mandatory 2FA, Geofencing & IP reputation shield, 15-minute session timeout); Webhook alert endpoint.
