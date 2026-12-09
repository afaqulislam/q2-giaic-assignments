"use client";

import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import { QRCodeSVG } from "qrcode.react";
import type { Student } from "@/lib/types";
import { downloadCardPng, printCard } from "@/lib/card-export";
import { toast } from "@/lib/toast";
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  FlipIcon,
  PrinterIcon,
} from "./icons";

type StudentCardProps = {
  student: Student;
  index: number;
  animate?: boolean;
};

type CardStyle = CSSProperties & { [key: `--${string}`]: string };

/** Card artwork geometry, in points, matching the official GIAIC card. */
const CARD = { width: 311.8, height: 193.6 };
const SKY = "#2EB6E8";
const INK = "#0F172A";
const DEEP = "#044E83";
const BADGE = "#7E8C8D";
const LOGO = "/images/giaic-logo.png";

function avatarUrl(studentId: string) {
  return `/images/avatars/${studentId}.svg`;
}

function watermarkUrl(studentId: string) {
  return `/images/avatars/${studentId}-watermark.svg`;
}

const FIELD_LINES = [
  { label: "Name", key: "name", baseline: 51.62 },
  { label: "Roll No", key: "rollNumber", baseline: 66.69 },
  { label: "Distance learning", key: "distanceLearning", baseline: 81.76 },
  { label: "City", key: "city", baseline: 96.83 },
  { label: "Center", key: "center", baseline: 111.9 },
  { label: "Campus", key: "campus", baseline: 126.96 },
  { label: "Days / Time", key: "daysTime", baseline: 142.03 },
  { label: "Batch ", key: "batch", baseline: 157.1 },
] as const;

const BACK_LINES = [
  { text: "Governor Sindh", baseline: 52.14 },
  { text: "Kamran Khan", baseline: 73.01 },
  { text: "Tessori's Initiative", baseline: 93.87 },
  { text: "for Artificial", baseline: 114.73 },
  { text: "Intelligence, Web 3.0", baseline: 135.6 },
  { text: "& Metaverse", baseline: 156.46 },
];

export default function StudentCard({
  student,
  index,
  animate = false,
}: StudentCardProps) {
  const frontRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const photo = avatarUrl(student.id);

  async function handleDownload() {
    if (!frontRef.current || busy) return;
    setBusy(true);
    try {
      await downloadCardPng(frontRef.current, student);
      toast("Front and back saved as PNG", "success");
    } catch {
      toast("Download failed — please try again", "error");
    } finally {
      setBusy(false);
    }
  }

  function handlePrint() {
    if (!frontRef.current) return;
    printCard(frontRef.current);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(student.rollNumber);
      setCopied(true);
      toast("Roll number copied", "success");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast("Clipboard is unavailable", "error");
    }
  }

  return (
    <article
      className={`student-card group${animate ? " reveal" : ""}`}
      style={{ "--i": String(index) } as CardStyle}
    >
      <div className="badge-stage">
        <div className="badge-flip" data-flipped={flipped}>
          {/* ------------------------------- FRONT ------------------------------ */}
          <div ref={frontRef} className="id-face id-front" aria-hidden={flipped}>
            <svg
              className="card-art"
              viewBox={`0 0 ${CARD.width} ${CARD.height}`}
              role="img"
              aria-label={`${student.name} — GIAIC student identity card, front`}
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width={CARD.width} height={CARD.height} fill="#fff" />

              {/* Student portrait with its blue keyline, top right. */}
              <image
                href={photo}
                x="215.62"
                y="5.84"
                width="91.57"
                height="91.57"
                preserveAspectRatio="xMidYMid slice"
              />
              <rect
                x="215.33"
                y="5.55"
                width="92.15"
                height="92.15"
                fill="none"
                stroke={SKY}
                strokeWidth="0.5795"
              />

              {/* Identity fields, exactly as they are printed on the card. */}
              {FIELD_LINES.map((line) => {
                const value = String(student[line.key]);
                const showColon = line.key !== "batch";
                return (
                  <text
                    key={line.key}
                    x="8.72"
                    y={line.baseline}
                    fontSize="9.27"
                    fontWeight="400"
                  >
                    <tspan fill={SKY} letterSpacing="-0.006em">
                      {line.label}
                      {showColon ? ":" : ""}
                    </tspan>
                    <tspan fill={INK}>{" " + value}</tspan>
                  </text>
                );
              })}

              {/* Signature rule + caption. */}
              <rect
                x="171.58"
                y="170.43"
                width="124.02"
                height="0.58"
                fill="#000"
              />
              <text
                x="182.3"
                y="185.5"
                fontSize="10.43"
                fontWeight="400"
                fill={SKY}
              >
                Authorized Signature
              </text>

              {/* Grey Q1 footer flag. */}
              <polygon
                points="7.52,180.28 73.01,180.28 59.19,191.87 -6.3,191.87 -6.3,186.08"
                fill={BADGE}
              />
              <text
                x="27.85"
                y="188.97"
                fontSize="8.11"
                fontWeight="400"
                fill="#fff"
              >
                Q1
              </text>

              {/* Faint portrait watermark. */}
              <image
                href={watermarkUrl(student.id)}
                x="72.48"
                y="1.78"
                width="166.91"
                height="166.91"
                opacity="0.1"
                preserveAspectRatio="xMidYMid slice"
              />

              {/* Blue rules and the thin black card edges. */}
              <rect width={CARD.width} height="1.8" fill={SKY} />
              <rect y="191.8" width={CARD.width} height="1.8" fill={SKY} />
              <rect
                x="0"
                width="0.6"
                height={CARD.height}
                fill="#000"
                shapeRendering="crispEdges"
              />
              <rect
                x={CARD.width - 0.6}
                width="0.6"
                height={CARD.height}
                fill="#000"
                shapeRendering="crispEdges"
              />
            </svg>
          </div>

          {/* -------------------------------- BACK ------------------------------ */}
          <div className="id-face id-back" aria-hidden={!flipped}>
            <svg
              className="card-art"
              viewBox={`0 0 ${CARD.width} ${CARD.height}`}
              role="img"
              aria-label={`${student.name} — GIAIC student identity card, back`}
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width={CARD.width} height={CARD.height} fill="#fff" />

              {/* Oversized GIAIC watermark. */}
              <image
                href={LOGO}
                x="81.72"
                y="3.52"
                width="148.36"
                height="186.61"
                opacity="0.1"
                preserveAspectRatio="none"
              />

              {/* Verification QR — decodes to the student's roll number. */}
              <QRCodeSVG
                value={student.rollNumber}
                x={199.9}
                y={30.7}
                width={55.7}
                height={55.7}
                size={55.7}
                level="M"
                marginSize={0}
                bgColor="#ffffff"
                fgColor="#000000"
                title={`${student.name} — ${student.rollNumber}`}
              />

              {/* Oversized Q1 mark. */}
              <text
                x="199.92"
                y="149.51"
                fontSize="55.64"
                fontWeight="700"
                fill={SKY}
              >
                Q1
              </text>

              {/* Initiative wordmark. */}
              {BACK_LINES.map((line) => (
                <text
                  key={line.text}
                  x="30.69"
                  y={line.baseline}
                  fontSize="13.91"
                  fontWeight="700"
                  fill={DEEP}
                >
                  {line.text}
                </text>
              ))}

              <rect width={CARD.width} height="1.8" fill={SKY} />
              <rect y="191.8" width={CARD.width} height="1.8" fill={SKY} />
              <rect
                x="0"
                width="0.6"
                height={CARD.height}
                fill="#000"
                shapeRendering="crispEdges"
              />
              <rect
                x={CARD.width - 0.6}
                width="0.6"
                height={CARD.height}
                fill="#000"
                shapeRendering="crispEdges"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ----------------------------- ACTIONS ----------------------------- */}
      <div className="tray-actions" data-export-hide>
        <button
          type="button"
          className="tray-btn"
          onClick={() => setFlipped((value) => !value)}
          aria-pressed={flipped}
          aria-label={
            flipped
              ? `Show the front of ${student.name}'s card`
              : `Show the back of ${student.name}'s card`
          }
          title={flipped ? "Show front" : "Show back"}
        >
          <FlipIcon />
          <span>{flipped ? "Front" : "Back"}</span>
        </button>

        <div className="ml-auto flex items-center gap-0.5">
          <button
            type="button"
            className="tray-btn"
            onClick={handleDownload}
            disabled={busy}
            title="Download front & back as PNG"
            aria-label={`Download ${student.name}'s card, front and back, as PNG`}
          >
            <DownloadIcon />
            <span>PNG</span>
          </button>
          <button
            type="button"
            className="tray-btn"
            onClick={handlePrint}
            title="Print card"
            aria-label={`Print ${student.name}'s card`}
          >
            <PrinterIcon />
            <span>Print</span>
          </button>
          <button
            type="button"
            className="tray-btn"
            onClick={handleCopy}
            title="Copy roll number"
            aria-label={`Copy ${student.name}'s roll number`}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span>Copy</span>
          </button>
        </div>
      </div>
    </article>
  );
}
