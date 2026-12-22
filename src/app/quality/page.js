import { redirect } from "next/navigation";

export const metadata = {
  alternates: { canonical: "/about/" },
  robots: { index: false, follow: true },
};

export default function QualityRedirect() {
  redirect("/about#quality");
}
