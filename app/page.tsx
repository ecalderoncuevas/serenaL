import { Hero } from "@/components/home/hero"
import { SiteHeader } from "@/components/home/site-header"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="w-full overflow-x-clip">
        <Hero />
      </main>
    </>
  )
}
