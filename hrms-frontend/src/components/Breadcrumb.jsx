"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Breadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <div className="mb-6 text-sm text-gray-600 flex flex-wrap gap-2">
      <Link href="/" className="text-blue-600">
        Home
      </Link>

      {segments.map((segment, index) => {
        const href = "/" + segments.slice(0, index + 1).join("/");

        return (
          <span key={index} className="flex gap-2">
            /
            <Link
              href={href}
              className="text-blue-600 capitalize"
            >
              {segment.replace("-", " ")}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
