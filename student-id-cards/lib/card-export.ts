"use client";

import { toPng } from "html-to-image";
import type { Student } from "./types";

function slug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function cardFileName(student: Student) {
  return `${slug(student.name)}-${student.rollNumber}.png`;
}

/** Hide controls via the data-export-hide attribute while capturing. */
function shouldInclude(node: Node) {
  return !(
    node instanceof HTMLElement && node.hasAttribute("data-export-hide")
  );
}

/**
 * Rasterise both card faces at 3x and save a single vertical PNG
 * (front on top, back below). The flip container is frozen so capture
 * is always upright and only the card artwork is included.
 */
export async function downloadCardPng(node: HTMLElement, student: Student) {
  const stage = node.closest<HTMLElement>(".badge-stage");
  const flip = stage?.querySelector<HTMLElement>(".badge-flip");
  const faces = stage
    ? Array.from(
        stage.querySelectorAll<HTMLElement>(".id-front, .id-back"),
      )
    : [node];

  flip?.classList.add("is-capturing");
  faces.forEach((face) => face.classList.add("is-capturing"));

  // Wait two frames so the capture-only styles are committed to layout.
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });

  try {
    // Rasterise both sides upright, then stack them vertically.
    const dataUrls = await Promise.all(
      faces.map((face) =>
        toPng(face, {
          cacheBust: true,
          pixelRatio: 3,
          filter: shouldInclude,
          style: {
            transform: "none",
            backfaceVisibility: "visible",
            overflow: "visible",
          },
        }),
      ),
    );

    const images = await Promise.all(
      dataUrls.map(
        (src) =>
          new Promise<HTMLImageElement>((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error("Card image failed to load"));
            image.src = src;
          }),
      ),
    );

    const width = images[0].naturalWidth;
    const height = images[0].naturalHeight;
    const gap = Math.round(width * 0.04); // white breathing room between faces
    const pad = Math.round(width * 0.03); // outer padding so borders never clip
    const canvas = document.createElement("canvas");
    canvas.width = width + pad * 2;
    canvas.height = height * images.length + gap * (images.length - 1) + pad * 2;

    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is unavailable");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    images.forEach((image, index) => {
      ctx.drawImage(
        image,
        pad,
        pad + index * (height + gap),
        width,
        height,
      );
    });

    const link = document.createElement("a");
    link.download = cardFileName(student).replace(/\.png$/, "-card.png");
    link.href = canvas.toDataURL("image/png");
    link.rel = "noopener";
    link.click();
  } finally {
    faces.forEach((face) => face.classList.remove("is-capturing"));
    flip?.classList.remove("is-capturing");
  }
}

export function printCard(node: HTMLElement) {
  const card = node.closest<HTMLElement>(".student-card") ?? node;
  document.body.classList.add("print-single");
  card.classList.add("is-printing");

  const cleanup = () => {
    document.body.classList.remove("print-single");
    card.classList.remove("is-printing");
  };

  window.addEventListener("afterprint", cleanup, { once: true });
  // Give the browser a frame to apply the print-only classes.
  window.setTimeout(() => window.print(), 80);
}
