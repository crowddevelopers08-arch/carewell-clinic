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
      <Script
        id="clarity-lhr"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zxfl1w2fti");
          `,
        }}
      />
      {children}
    </>
  );
}
