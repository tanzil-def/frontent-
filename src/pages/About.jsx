import { assets } from "../assets/assets"

const About = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 text-gray-500">
        <p>ABOUT <span className="text-gray-700 font-medium">US</span></p>
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-12">
        <img className="w-full md:max-w-[360px]" src={assets.about_image} alt="about us" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600">
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Saepe esse sit consequuntur quisquam eligendi consectetur tempore, blanditiis et facere beatae.</p>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Culpa quis ipsa sed ex voluptatibus voluptatum consequuntur reprehenderit asperiores. Optio, magni? Cumque harum assumenda nostrum ex.</p>
          <p className="text-gray-800">Our Vision</p>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Animi laboriosam aliquid fugiat a expedita non?</p>
        </div>
      </div>
      <div className="text-xl my-4">
        <p>WHY <span className="text-gray-700 font-medium">CHOOSE US</span></p>
      </div>
      <div className="flex flex-col md:flex-row mb-20">
        <div className="px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer ">
          <b>Efficiency:</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum ullam nulla dicta.</p>
        </div>
        <div className="px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer ">
          <b>Convenience:</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus ipsum eligendi voluptatem. Ut, in beatae?</p>
        </div>
        <div className="px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer ">
          <b>Personalization:</b>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reprehenderit deleniti beatae placeat amet?</p>
        </div>
      </div>
    </div>
  )
}
export default About