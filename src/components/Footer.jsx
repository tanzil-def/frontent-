import logoH from "../assets/logoH.png";

const Footer = () => {
  return (
    <footer className="bg-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-sm">

          {/* Left Section */}
          <div>
            <img className="mb-5 w-32 object-contain" src={logoH} alt="logo" />

            <p className="text-gray-600 leading-6 max-w-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore
              expedita minus eaque harum laborum, libero quasi distinctio mollitia
              asperiores quo.
            </p>
          </div>

          {/* Center Section */}
          <div>
            <p className="text-xl font-semibold mb-5">Company</p>
            <ul className="flex flex-col gap-2 text-gray-600">
              <li className="hover:text-blue-600 cursor-pointer">Home</li>
              <li className="hover:text-blue-600 cursor-pointer">About Us</li>
              <li className="hover:text-blue-600 cursor-pointer">Contact Us</li>
              <li className="hover:text-blue-600 cursor-pointer">Privacy Policy</li>
            </ul>
          </div>

          {/* Right Section */}
          <div>
            <p className="text-xl font-semibold mb-5">GET IN TOUCH</p>
            <ul className="flex flex-col gap-2 text-gray-600">
              <li className="hover:text-blue-600 cursor-pointer">
                +880175685356
              </li>
              <li className="hover:text-blue-600 cursor-pointer">
                contact@prescripto.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10">
          <hr />
          <p className="py-5 text-sm text-center text-gray-600">
            Copyright © Prescripto 2025. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
