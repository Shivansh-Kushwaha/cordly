// import { useState } from "react";
// import { Search, Send, Phone, Video } from "lucide-react";

// const HomePage = () =>{
//   const [messages, setMessages] = useState([
//     { from: "other", text: "What’s up?" },
//     { from: "me", text: "Good you?" },
//     { from: "other", text: "I’m fine" },
//     { from: "other", text: "What you up to?" },
//     { from: "me", text: "I’m in class" },
//     { from: "me", text: "Because I'm sitting at the back" },
//   ]);

//   const [input, setInput] = useState("");

//   const sendMessage = () => {
//     if (!input.trim()) return;
//     setMessages([...messages, { from: "me", text: input }]);
//     setInput("");
//   };

//   return (
//     <div className="w-full h-screen bg-gray-200 p-6 flex justify-center items-center">
//       <div className="w-[90%] h-[90%] rounded-3xl bg-gray-900 bg-opacity-30 backdrop-blur-xl text-white flex overflow-hidden">

//         {/* Sidebar */}
//         <div className="w-20 bg-gray-800 bg-opacity-40 flex flex-col items-center py-6 space-y-8 border-r border-gray-700">
//           <div className="w-12 h-12 rounded-full bg-gray-500"></div>
//           <button className="text-xl">🏠</button>
//           <button className="text-xl">💬</button>
//           <button className="text-xl">⚙️</button>
//         </div>

//         {/* Contact and group list */}
//         <div className="w-1/3 p-6 space-y-6 border-r border-gray-700 overflow-y-auto">
//           <div className="flex items-center bg-gray-700 bg-opacity-40 px-4 py-2 rounded-2xl">
//             <Search className="w-5 h-5 text-gray-300" />
//             <input
//               type="text"
//               placeholder="Search"
//               className="bg-transparent w-full ml-2 focus:outline-none text-gray-300"
//             />
//           </div>

//           <div>
//             <h2 className="text-gray-300 mb-2">Groups</h2>
//             <div className="space-y-4">
//               <ContactItem name="Kingdom Internship Team" message="Nice day bro" />
//               <ContactItem name="Just fun" message="Nice one guys what's up" />
//             </div>
//           </div>

//           <div>
//             <h2 className="text-gray-300 mb-2">Person</h2>
//             <div className="space-y-4">
//               <ContactItem name="Amira" message="Are you coming baby?" />
//               <ContactItem name="Wealth" message="Because I'm sitting in the back" />
//               <ContactItem name="Blessing" message="Hey did you call this morning?" />
//               <ContactItem name="Tee" message="Make sure to come next week" />
//             </div>
//           </div>
//         </div>

//         {/* Chat window */}
//         <div className="flex-1 p-6 flex flex-col justify-between">
//           <ChatHeader />

//           <div className="flex-1 overflow-y-auto py-4 space-y-4">
//             {messages.map((msg, i) => (
//               <div
//                 key={i}
//                 className={`max-w-xs px-4 py-2 rounded-2xl text-sm backdrop-blur-xl ${
//                   msg.from === "me"
//                     ? "bg-gray-800 bg-opacity-60 ml-auto"
//                     : "bg-gray-700 bg-opacity-50"
//                 }`}
//               >
//                 {msg.text}
//               </div>
//             ))}
//           </div>

//           <div className="flex items-center space-x-3 bg-gray-800 bg-opacity-40 px-4 py-3 rounded-2xl mt-2">
//             <input
//               type="text"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Type your message..."
//               className="flex-1 bg-transparent text-gray-200 focus:outline-none"
//             />
//             <Send onClick={sendMessage} className="w-6 h-6 cursor-pointer" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function ChatHeader() {
//   return (
//     <div className="flex items-center justify-between pb-4 border-b border-gray-700">
//       <div className="flex items-center space-x-3">
//         <div className="w-10 h-10 rounded-full bg-gray-500" />
//         <div>
//           <h2 className="font-semibold">Wealth</h2>
//           <p className="text-sm text-gray-300">Online · Last seen 2:45pm</p>
//         </div>
//       </div>
//       <div className="flex items-center space-x-4">
//         <Phone className="cursor-pointer" />
//         <Video className="cursor-pointer" />
//       </div>
//     </div>
//   );
// }

// function ContactItem({ name, message }) {
//   return (
//     <div className="bg-gray-700 bg-opacity-40 p-4 rounded-2xl backdrop-blur-xl cursor-pointer hover:bg-gray-600 transition">
//       <h3 className="font-medium">{name}</h3>
//       <p className="text-sm text-gray-300">{message}</p>
//     </div>
//   );
// }


// export default HomePage;


import { useChatStore } from "../store/useChatStore";

import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";

const HomePage = () => {
  const { selectedUser } = useChatStore();

  return (
    <div className="h-screen bg-base-200">
      <div className="flex items-center justify-center pt-20 px-4">
        <div className="bg-base-100 rounded-lg shadow-cl w-full max-w-6xl h-[calc(100vh-8rem)]">
          <div className="flex h-full rounded-lg overflow-hidden">
            <Sidebar />

            {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
          </div>
        </div>
      </div>
    </div>
  );
};
export default HomePage;
