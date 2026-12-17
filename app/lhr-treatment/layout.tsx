import Script from "next/script";

// Same Google Ads tag as the /treatment landing page.
export default function LhrTreatmentLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Script
        id="gtm-loader"
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtm.js?id=AW-18400739132"
      />
      <Script
        id="gtm-datalayer"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `,
        }}
      />
      {children}
    </>
  );
}
