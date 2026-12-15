import { notFound } from "next/navigation";

// With two root layouts there is no app-wide not-found page, so any address
// that matches nothing lands here and shows the classic 404 page.
export default function Missing() {
  notFound();
}
