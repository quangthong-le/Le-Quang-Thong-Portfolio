"use client";

import Image from "next/image";
import { type MouseEvent, useEffect, useId, useRef, useState } from "react";

type MediaLightboxItem = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  previewAspectRatio?: string;
  previewObjectPosition?: string;
  previewTransform?: string;
};

type MediaLightboxProps = {
  items: readonly MediaLightboxItem[];
  galleryLabel?: string;
  previewSizes?: string;
  previewAspectRatio?: string;
  previewObjectFit?: "cover" | "contain";
};

export function MediaLightbox({
  items,
  galleryLabel = "Project image gallery",
  previewSizes = "(max-width: 520px) calc(100vw - 2.5rem), (max-width: 880px) 50vw, 380px",
  previewAspectRatio,
  previewObjectFit = "cover",
}: MediaLightboxProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  const safeIndex = Math.min(activeIndex, Math.max(items.length - 1, 0));
  const activeItem = items[safeIndex];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousBodyOverflow;

      if (dialog.open) {
        dialog.close();
      }

      lastFocusedElementRef.current?.focus();
    };
  }, [isOpen]);

  function openItem(index: number, trigger: HTMLButtonElement) {
    lastFocusedElementRef.current = trigger;
    setActiveIndex(index);
    setIsOpen(true);
  }

  function closeDialog() {
    setIsOpen(false);
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      closeDialog();
    }
  }

  if (!activeItem) {
    return null;
  }

  return (
    <>
      <ul className="media-gallery" aria-label={galleryLabel}>
        {items.map((item, index) => (
          <li className="media-gallery__item" key={`${item.src}-${index}`}>
            <figure className="media-gallery__figure">
              <button
                className="media-gallery__trigger"
                type="button"
                aria-label={`View ${item.caption ?? item.alt} full size`}
                onClick={(event) => openItem(index, event.currentTarget)}
              >
                <span
                  className="media-gallery__preview"
                  style={
                    item.previewAspectRatio ?? previewAspectRatio
                      ? { aspectRatio: item.previewAspectRatio ?? previewAspectRatio }
                      : undefined
                  }
                >
                  <Image
                    className="media-gallery__image"
                    src={item.src}
                    alt={item.alt}
                    fill
                    quality={88}
                    sizes={previewSizes}
                    style={{
                      objectFit: previewObjectFit,
                      objectPosition: item.previewObjectPosition ?? "center",
                      transform: item.previewTransform ?? "none",
                    }}
                  />
                </span>
              </button>
              {item.caption ? (
                <figcaption className="media-gallery__caption">
                  {item.caption}
                </figcaption>
              ) : null}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="media-lightbox"
        aria-labelledby={titleId}
        aria-modal="true"
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClose={() => setIsOpen(false)}
        onClick={handleBackdropClick}
      >
        <h2 className="sr-only" id={titleId}>
          Expanded project image
        </h2>
        <div className="media-lightbox__content">
          <button
            ref={closeButtonRef}
            className="media-lightbox__close"
            type="button"
            onClick={closeDialog}
            aria-label="Close image preview"
          >
            <span aria-hidden="true">×</span>
          </button>
          {isOpen ? (
            <Image
              className="media-lightbox__image"
              src={activeItem.src}
              alt={activeItem.alt}
              width={activeItem.width}
              height={activeItem.height}
              loading="eager"
              style={{
                objectPosition: activeItem.previewObjectPosition ?? "center",
                transform: activeItem.previewTransform ?? "none",
              }}
              unoptimized
            />
          ) : null}
        </div>
      </dialog>
    </>
  );
}
