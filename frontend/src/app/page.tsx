import Footer from "@/components/home/layout/Footer"
import Contact from "../components/home/sections/Contact"
import FAQ from "../components/home/sections/FAQ"
import MyProBg from "../components/home/sections/MyProBg"
import GetStarted from "../components/home/sections/GetStarted"
import LetsChat from "../components/home/sections/LetsChat"
import WorkWithMe from "../components/home/sections/WorkWithMe"
import MySpec from "@/components/home/sections/MySpec"
import MainPage from "@/components/home/sections/MainPage"

const page = () => {
  return (
    <div className="min-h-screen">
      <MainPage/>
      <MySpec/>
      <WorkWithMe />
      <LetsChat />
      <FAQ />
      <MyProBg />
      <GetStarted />
      <Contact />
      <Footer />
    </div>
  )
}

export default page