import { useState } from 'react';

const welcomeData = [
  { msg: "Welcome Back, Champion!", tag: "Ready to conquer today's challenges?" },
  { msg: "Hello there, Achiever!", tag: "Let's make today productive and successful." },
  { msg: "Greetings, Trailblazer!", tag: "Your next big breakthrough awaits." },
  { msg: "Good to see you!", tag: "Consistency is the key to excellence." },
  { msg: "Welcome Aboard!", tag: "Empowering education, one step at a time." },
  { msg: "Hey, Visionary!", tag: "Transforming learning into an incredible journey." },
  { msg: "Welcome to your Hub!", tag: "Everything you need to succeed is right here." },
  { msg: "Glad you're here!", tag: "Focus on your goals, we'll handle the rest." },
  { msg: "Hello, Innovator!", tag: "Pushing boundaries in the digital learning space." },
  { msg: "Welcome, Leader!", tag: "Inspiring success and continuous growth." }
];

const WelcomeHeader = ({ userName }) => {
  const [content] = useState(
    () => welcomeData[Math.floor(Math.random() * welcomeData.length)]
  );

  return (
    <div className="relative overflow-hidden card-3d py-7 px-6 md:px-10 mb-6 animate-fade-in">
      <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left">
        <div className="flex items-center gap-2.5 mb-2">
          <span className="px-3 py-1 rounded-full bg-[#FF6347]/15 text-[#FF6347] font-fredoka text-xs font-semibold">
            Live Portal
          </span>
          <span className="font-playwrite text-xs text-gray-500 dark:text-gray-400">
            secure workspace
          </span>
        </div>

        <h1 className="font-quantico text-2xl sm:text-3xl font-bold flex flex-wrap justify-center md:justify-start items-center gap-2 text-gray-900 dark:text-white">
          {content.msg} {userName && <span className="text-[#FF6347]">{userName}</span>}
        </h1>
        <p className="font-cormorant italic text-lg sm:text-xl text-gray-600 dark:text-gray-300 mt-1.5">
          {content.tag}
        </p>
      </div>
    </div>
  );
};

export default WelcomeHeader;
