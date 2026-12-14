"use client";

import { useEffect } from "react";
import Script from "next/script";
import {
  isMetaPixelConfigured,
  META_CHECKOUT_UNIT_VALUE,
  META_PIXEL_ID,
  trackMetaEvent,
} from "@/lib/meta-pixel";

export default function MetaPixel() {
  if (!isMetaPixelConfigured()) return null;

  const pixelId = META_PIXEL_ID;

  return (
    <>
      <Script
        id="meta-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${pixelId}');
fbq('track','PageView');
`,
        }}
      />
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
        />
      </noscript>
      <MetaPixelClickTracking />
    </>
  );
}

function MetaPixelClickTracking() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const anchor = (e.target as Element | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";

      if (href === "#order" || href.endsWith("#order")) {
        trackMetaEvent("InitiateCheckout", {
          value: META_CHECKOUT_UNIT_VALUE,
          currency: "KRW",
        });
        return;
      }

      if (href.startsWith("tel:")) {
        trackMetaEvent("Contact");
      }
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}