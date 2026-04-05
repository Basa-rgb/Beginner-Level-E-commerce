import React from "react";
import img1 from "../../assets/img/people/1.png"
import img2 from "../../assets/img/people/2.png"
import img3 from "../../assets/img/people/3.png"
const LeaveMessage = () => {
  const people = [
    {
      img: img1,
      name: "James Anderson",
      post: "Software Engineer",
      ph: "+1 234 567 8901",
      email: "james.ander@gmail.com",
    },
    {
      img: img2,
      name: "Sarah Mitchell",
      post: "UI/UX Designer",
      ph: "+1 987 654 3210",
      email: "sarah.mitc@gmail.com",
    },
    {
      img: img3,
      name: "David Carter",
      post: "Product Manager",
      ph: "+1 456 789 0123",
      email: "david.carter@gmail.com",
    },
  ];
  return (
    <section className="flex flex-col lg:flex-row gap-10 p-5 min-h-screen items-center justify-center md:border m-4 rounded-2xl">
      <div className="max-w-2xl w-full lg:w-1/2 border-gray-300 bg-white rounded-lg shadow-2xl p-10">
        <div>
          <div className="py-3">
            <p className="text-green-500 text-sm tracking-widest font-semibold">LEAVE MESSAGE</p>
            <h1 className="text-2xl  font-bold">We Love To Hear From You</h1>
          </div>
          <label className=" block mb-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-1 resize-none "
            />
          </label>
          <label className=" block mb-4">
            <input
              type="email"
              placeholder="E-mail"
              className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-1 resize-none "
            />
          </label>

          <label className="block mb-4">
            <input
              type="text"
              placeholder="Subject"
              className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-1 resize-none  "
            />
          </label>
          <label className="block mb-4">
            <textarea
              type="text"
              placeholder="Your Message...."
              className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-1   resize-none h-32"
            />
          </label>
         <button className="bg-green-500 text-white px-6 py-3 rounded-md transition duration-300 hover:bg-green-600 hover:scale-105 cursor-pointer">
            Submit
          </button>
        </div>
      </div>

      <div className=" w-full lg:w-1/4">
        <div className="flex flex-col justify-center h-full">
          {people.map((person, index) => (
            <div
              key={index}
              className="flex gap-4 p-3 justify-center border rounded-lg mb-3 items-start shadow-md bg-white cursor-pointer "
            >
              <img
                src={person.img}
                alt="img"
                className="rounded-full w-16 h-16"
              />
              <div className="flex flex-col h-full">
                <h1>{person.name}</h1>
                <p className="text-green-500 text-sm">{person.post}</p>
                <p>{person.ph}</p>
                <p className="text-sm">{person.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeaveMessage;
