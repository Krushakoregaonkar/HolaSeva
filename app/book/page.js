import { Suspense } from "react";
import BookingForm from "@/components/BookingForm";
import { Loader } from "@/components/ui";

export default function BookPage() {
  return <Suspense fallback={<Loader />}><BookingForm /></Suspense>;
}
