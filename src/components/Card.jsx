function Card() {
  const person = {
    id: "dev-12345",
    firstName: "Alex",
    lastName: "Doe",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704w",
    jobTitle: "Frontend Developer",
    company: "Innovatech Solutions",
    email: "alex.doe@example.com",
    phone: "+1 (555) 123-4567",
    location: {
      city: "Metropolis",
      country: "USA",
    },
    bio: "A passionate developer with a love for creating intuitive and dynamic user interfaces. 💻✨",
    socials: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/",
        icon: "bxl-linkedin-square",
        color: "text-cyan-700",
        hoverColor: "hover:text-cyan-900",
      },
      {
        name: "GitHub",
        url: "https://github.com/",
        icon: "bxl-github",
        color: "text-slate-900",
        hoverColor: "hover:text-slate-700",
      },
      {
        name: "Twitter",
        url: "https://twitter.com/",
        icon: "bxl-twitter",
        color: "text-cyan-500",
        hoverColor: "hover:text-cyan-700",
      },
    ],
  };
  return (
    <div className="bg-white text-center p-4 sm:p-6 rounded-xl shadow-2xl shadow-slate-200">
      <div className="flex items-center justify-center bg-teal-700 p-2 rounded-lg min-h-36 relative mb-10 sm:mb-20">
        <img
          src={person.avatar}
          alt={person.firstName}
          className="w-32 sm:w-40 rounded-full p-1 border-4 border-slate-200 absolute top-14 "
        ></img>
      </div>
      <p className="text-3xl sm:text-4xl font-light text-slate-800 font-sans my-4">
        {person.firstName} {person.lastName}
      </p>
      <p className="text-slate-500 max-w-[22em] mb-6 pb-6 border-b-2 border-slate-200 text-center mx-auto">
        {person.bio}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-center sm:text-left px-4 sm:px-12 mb-4">
        <div className="flex items-center justify-center sm:justify-start space-x-2 ">
          <i className="bx bxs-briefcase text-2xl text-teal-400 hover:text-teal-600 transition-all duration-300"></i>
          <p className="text-slate-500 font-sans text-lg hover:text-slate-600 transition-all duration-300">
            {person.jobTitle}
          </p>
        </div>
        <div className="flex items-center justify-center sm:justify-start space-x-2">
          <i className="bx bxs-buildings text-2xl text-teal-400 hover:text-teal-600 transition-all duration-300"></i>
          <p className="text-slate-500 font-sans text-lg  hover:text-slate-600 transition-all duration-300">
            {person.company}
          </p>
        </div>
        <div className="flex items-center justify-center sm:justify-start space-x-2">
          <i className="bx bxs-envelope text-2xl text-teal-400 hover:text-teal-600 transition-all duration-300"></i>
          <p className="text-slate-500 font-sans text-lg  hover:text-slate-600 transition-all duration-300">
            {person.email}
          </p>
        </div>
        <div className="flex items-center justify-center sm:justify-start space-x-2">
          <i className="bx bxs-phone text-2xl text-teal-400 hover:text-teal-600 transition-all duration-300"></i>
          <p className="text-slate-500 font-sans text-lg  hover:text-slate-600 transition-all duration-300">
            {person.phone}
          </p>
        </div>
      </div>
      <div className="flex items-baseline justify-center space-x-1">
        <i className="bx bx-current-location text-xl text-teal-500 hover:text-teal-600 transition-all duration-300"></i>
        <p className="text-slate-500 font-sans mb-3 hover:text-slate-600 transition-all duration-300">
          {person.location.city}, {person.location.country}
        </p>
      </div>
      <div className="text-3xl space-x-4 py-3 ">
        {person.socials.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i
              className={`bx ${social.icon} ${social.color} ${social.hoverColor} cursor-pointer transition-all duration-300`}
            ></i>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Card;
