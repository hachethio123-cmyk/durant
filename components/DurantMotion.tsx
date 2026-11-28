"use client";

import { useEffect } from "react";

export default function DurantMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (reduceMotion.matches) return;

    const cardSelector =
      ".admin-premium-card, .admin-stat-card, .admin-hero, [data-tilt='true']";

    const revealSelector =
      "main section, main article, .admin-premium-card, .admin-stat-card, .admin-hero";

    const isProtected = (element: HTMLElement) =>
      !!element.closest(
        "#durant-student-sidebar, aside, .durant-welcome"
      );

    const resetCard = (card: HTMLElement) => {
      card.style.removeProperty("transform");
      card.style.removeProperty("--durant-card-x");
      card.style.removeProperty("--durant-card-y");
    };

    let activeCard: HTMLElement | null = null;
    let pointerFrame = 0;
    let revealFrame = 0;

    let pointerX = 0;
    let pointerY = 0;
    let pointerTarget: EventTarget | null = null;

    const updateTilt = () => {
      pointerFrame = 0;

      if (!finePointer.matches) return;

      const target = pointerTarget;
      if (!(target instanceof Element)) {
        if (activeCard) resetCard(activeCard);
        activeCard = null;
        return;
      }

      const card = target.closest<HTMLElement>(cardSelector);

      if (activeCard && activeCard !== card) {
        resetCard(activeCard);
        activeCard = null;
      }

      if (!card || isProtected(card)) {
        if (card) resetCard(card);
        return;
      }

      activeCard = card;

      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = (pointerX - rect.left) / rect.width;
      const y = (pointerY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 7;
      const rotateX = (0.5 - y) * 7;

      card.style.setProperty("--durant-card-x", `${x * 100}%`);
      card.style.setProperty("--durant-card-y", `${y * 100}%`);

      card.style.transform =
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType === "touch") return;

      pointerX = event.clientX;
      pointerY = event.clientY;
      pointerTarget = event.target;

      if (!pointerFrame) {
        pointerFrame = requestAnimationFrame(updateTilt);
      }
    };

    const onPointerOut = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;

      const card = event.target.closest<HTMLElement>(cardSelector);
      if (!card) return;

      if (
        event.relatedTarget instanceof Node &&
        card.contains(event.relatedTarget)
      ) {
        return;
      }

      resetCard(card);

      if (activeCard === card) activeCard = null;
    };

    let revealObserver: IntersectionObserver | null = null;

    const prepareReveal = (root: ParentNode) => {
      if (!revealObserver) return;

      if (
        root instanceof HTMLElement &&
        root.matches(revealSelector) &&
        !isProtected(root) &&
        root.dataset.durantReveal !== "done"
      ) {
        root.dataset.durantReveal = "done";
        root.classList.add("durant-reveal");
        revealObserver.observe(root);
      }

      root.querySelectorAll(revealSelector).forEach((element) => {
        if (!(element instanceof HTMLElement)) return;
        if (isProtected(element)) return;
        if (element.dataset.durantReveal === "done") return;

        element.dataset.durantReveal = "done";
        element.classList.add("durant-reveal");
        revealObserver?.observe(element);
      });
    };

    const pendingNodes = new Set<HTMLElement>();

    const flushAddedNodes = () => {
      revealFrame = 0;

      pendingNodes.forEach((node) => prepareReveal(node));
      pendingNodes.clear();
    };

    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add("durant-revealed");
            revealObserver?.unobserve(entry.target);
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -35px 0px",
        }
      );

      prepareReveal(document);
    }

    const mutationObserver =
      revealObserver && "MutationObserver" in window
        ? new MutationObserver((records) => {
            records.forEach((record) => {
              record.addedNodes.forEach((node) => {
                if (node instanceof HTMLElement) {
                  pendingNodes.add(node);
                }
              });
            });

            if (pendingNodes.size && !revealFrame) {
              revealFrame = requestAnimationFrame(flushAddedNodes);
            }
          })
        : null;

    mutationObserver?.observe(document.body, {
      childList: true,
      subtree: true,
    });

    document.addEventListener("pointermove", onPointerMove, {
      passive: true,
    });
    document.addEventListener("pointerout", onPointerOut, {
      passive: true,
    });

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);

      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      if (revealFrame) cancelAnimationFrame(revealFrame);

      mutationObserver?.disconnect();
      revealObserver?.disconnect();

      pendingNodes.clear();

      if (activeCard) resetCard(activeCard);
    };
  }, []);

  return null;
}
