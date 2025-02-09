import { assets } from "../assets/assets"

const Footer = () => {
  return (
    <div className="md:mx-10">
        <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
            {/* Left section */}
            <div>
                <img className="mb-5 w-40" src={assets.logo} alt="logo" />
                <p className="w-full md:w-2/3 text-gray-600 leading-6">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore expedita minus eaque harum laborum, libero quasi distinctio mollitia asperiores quo.</p>
            </div>
            {/* Center section */}
            <div>
                <p className="text-xl font-medium mb-5">Company</p>
                <ul className="flex flex-col gap-2 text-gray-600">
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            {/* Right section */}
            <div>
                <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
                <ul className="flex flex-col gap-2 text-gray-600">
                    <li>+23 808 8737 8383</li>
                    <li>contact@prescripto.com</li>
                </ul>
            </div>
        </div>
        <div>
            <hr />
            <p className="py-5 text-sm text-center">Copyright &copy; Prescripto 2025. All Rights Reserved.</p>
        </div>
    </div>
  )
}
export default Footer