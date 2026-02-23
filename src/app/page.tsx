import Navbar from '@/components/Navbar/Navbar'
import Hero from '@/components/Hero/Hero'
import Services from '@/components/Services/Services'
import WhyUs from '@/components/WhyUs/WhyUs'
import Contact from '@/components/Contact/Contact'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Contact />
      </main>
    </>
  )
}