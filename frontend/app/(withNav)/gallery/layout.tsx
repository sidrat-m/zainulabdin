import { Metadata } from "next"

export const metadata: Metadata = {

  title: "Gallery | Zainul Abdin Farroque",
  description: "Learn about Zainul Abdin Farroquer, his background, and his vision for Noakhali.",

}

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
