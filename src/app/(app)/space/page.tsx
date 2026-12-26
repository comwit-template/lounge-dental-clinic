import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Space from "@/services/app/page/space";

export const metadata = buildMetadata({ title: "공간", description: "대기 공간과 진료실, 상담실, 세면 공간을 소개합니다.", path: "/space" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Space />
    </Suspense>
  );
}
