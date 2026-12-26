import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Booking from "@/services/app/page/booking";

export const metadata = buildMetadata({ title: "예약 확인", description: "예약번호와 전화번호로 예약 내역을 확인할 수 있습니다.", path: "/booking", noIndex: true });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Booking />
    </Suspense>
  );
}
