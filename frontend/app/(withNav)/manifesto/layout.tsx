import { Metadata } from "next"

export const metadata: Metadata = {

  title: "Manifesto | Zainul Abdin Farroque",
  description: "Learn about Zainul Abdin Farroque, his background, and his vision for Noakhali.",

}

export default function ManifestoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
