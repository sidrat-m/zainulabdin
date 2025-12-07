import { Metadata } from "next"

export const metadata: Metadata = {

  title: "About |Zainul Abdin Farroque",
  description: "Learn about Zainul Abdin Farroque, his background, and his vision for Noakhali.",

}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
