"use client";

import Script from "next/script";
import { useCallback } from "react";

/** 51.la 全站统计（与官方嵌入片段等效，适配 Next.js App Router） */
const LA_SDK = "https://sdk.51.la/js-sdk-pro.min.js";
const LA_ID = "3KeTMyVxocFPTdcm";

export default function La51Analytics() {
  const onSdkLoad = useCallback(() => {
    const w = window as Window & {
      LA?: { init: (opts: { id: string; ck: string }) => void };
    };
    w.LA?.init({ id: LA_ID, ck: LA_ID });
  }, []);

  return (
    <Script
      id="LA_COLLECT"
      strategy="afterInteractive"
      src={LA_SDK}
      charSet="UTF-8"
      onLoad={onSdkLoad}
    />
  );
}
