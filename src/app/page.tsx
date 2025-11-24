"use client";
import Button from "@/components/button";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Button
        className="bg-black text-white"
        onClick={() => router.push("/menu/products")}
      >
        برو به صفحه محصولات
      </Button>
    </div>
  );
}
