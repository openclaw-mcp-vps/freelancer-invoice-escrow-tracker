import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InvoiceEscrow Tracker — Know When You'll Get Paid",
  description:
    "Track payment status across Upwork, Fiverr, PayPal, and Stripe. ML-powered payment probability scoring and cash flow forecasting for freelancers earning $50k+."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="7fcaa097-0d9e-4b53-b156-3ca273c26675"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
