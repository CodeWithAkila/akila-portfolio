import { Mail, Phone } from "lucide-react";
import profileImg from "../assets/akila.jpg";

function Contact() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-20 px-6">

      {/* Heading */}
     

      <div className="flex justify-center ">

        {/* Gradient Border Wrapper */}
        <div className="gradient-border  rounded-3xl p-[2px]">

          {/* Glass Card */}
          <div
            className="max-w-md w-full purple-600
            backdrop-blur-xl bg-white/30 dark:bg-slate-900/30
            rounded-3xl p-10 text-center
            shadow-2xl transition-all duration-500
            hover:scale-105"
          >

            {/* Profile Image */}
            <div className="flex justify-center mb-6">
              <img
                src={profileImg}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover 
                border-4 border-blue-400 shadow-lg"
              />
            </div>

            {/* Name */}
            <h3 className="text-3xl font-semibold mb-2">
              AKILA M
            </h3>

            {/* Role */}
            <p className="text-gray-600 dark:text-gray-300 tracking-widest mb-6">
              Frontend Developer
            </p>

            {/* Divider */}
            <div className="h-[1px] w-20 bg-gray-400 mx-auto mb-6"></div>

            {/* Email */}
            <div className="flex items-center justify-center gap-3 mb-4 text-gray-700 dark:text-gray-300">
              <Mail size={20} />
              <span>akilamariappan16@gmail.com</span>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-center gap-3 text-gray-700 dark:text-gray-300">
              <Phone size={20} />
              <span>+91 8045696123</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;