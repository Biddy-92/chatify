// import { useEffect } from "react";
// import { useChatStore } from "../store/useChatStore";
// import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
// import { useAuthStore } from "../store/useAuthStore";

// function ContactList() {
//   const { getAllContacts, allContacts, setSelectedUser, isUsersLoading } = useChatStore();
//   const { onlineUsers } = useAuthStore();

//   useEffect(() => {
//     getAllContacts();
//   }, [getAllContacts]);

//   if (isUsersLoading) return <UsersLoadingSkeleton />;

//   return (
//     <>
//       {allContacts.map((contact) => (
//         <div
//           key={contact._id}
//           className="bg-cyan-500/10 p-4 rounded-lg cursor-pointer hover:bg-cyan-500/20 transition-colors"
//           onClick={() => setSelectedUser(contact)}
//         >
//           <div className="flex items-center gap-3">
//             <div className={`avatar ${onlineUsers.includes(contact._id) ? "online" : "offline"}`}>
//               <div className="size-12 rounded-full">
//                 <img src={contact.profilePic || "/avatar.png"} />
//               </div>
//             </div>
//             <h4 className="text-slate-200 font-medium">{contact.fullName}</h4>
//           </div>
//         </div>
//       ))}
//     </>
//   );
// }
// export default ContactList;



// from chat gpt 

import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
import { useAuthStore } from "../store/useAuthStore";

function ContactList() {
  const { getAllContacts, allContacts, setSelectedUser, isUsersLoading } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getAllContacts();
  }, [getAllContacts]);

  if (isUsersLoading) return <UsersLoadingSkeleton />;

  // safety: ensure we always have an array to map over
  const safeContacts = Array.isArray(allContacts) ? allContacts : [];

  // safety: ensure onlineUsers is an array before calling includes
  const safeOnlineUsers = Array.isArray(onlineUsers) ? onlineUsers : [];

  return (
    <>
      {safeContacts.map((contact) => {
        // safety: contact might be null/undefined, id might be missing
        const id = contact?._id ?? contact?.id ?? null;
        const isOnline = id ? safeOnlineUsers.includes(id) : false;

        return (
          <div
            key={id || Math.random().toString(36).slice(2)} // fallback key (avoid using Math.random in large lists frequently)
            className="bg-cyan-500/10 p-4 rounded-lg cursor-pointer hover:bg-cyan-500/20 transition-colors"
            onClick={() => id && setSelectedUser(contact)}
          >
            <div className="flex items-center gap-3">
              <div className={`avatar ${isOnline ? "online" : "offline"}`}>
                <div className="size-12 rounded-full">
                  <img src={contact?.profilePic || "/avatar.png"} alt={contact?.fullName || "user avatar"} />
                </div>
              </div>
              <h4 className="text-slate-200 font-medium">{contact?.fullName || "Unknown"}</h4>
            </div>
          </div>
        );
      })}
    </>
  );
}
export default ContactList;
