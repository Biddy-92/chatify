import React from 'react'
import { useChatStore } from '../store/useChatStore'
import BorderAnimatedContainer from '../components/BorderAnimatedContainer';
import ProfileHeader from "../components/ProfileHeader";
import ActiveTabSwitch from "../components/ActiveTabSwitch";
import ChatsList from "../components/ChatsList";
import ContactList from "../components/ContactList";
import ChatContainer from "../components/ChatContainer";
import NoConversationPlaceholder from "../components/NoConversationPlaceholder";



import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels";

export default function ChatPage() {
  const { activeTab, selectedUser } = useChatStore();

  return (
    <div className="relative w-full max-w-6xl h-[800px] mx-auto">
      <BorderAnimatedContainer>
        <PanelGroup direction="horizontal">
        {/* LEFT SIDEBAR */}
        <Panel defaultSize={25} minSize={15} maxSize={40}>
          <div className="h-full bg-slate-800/50 backdrop-blur-sm flex flex-col">
            <ProfileHeader />
            <ActiveTabSwitch />
            <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-700">
              {activeTab === "chats" ? <ChatsList /> : <ContactList />}
            </div>
          </div>
        </Panel>

        {/* RESIZE HANDLE */}
        <PanelResizeHandle className="w-1 bg-slate-700 hover:bg-slate-500 cursor-col-resize" />

        {/* RIGHT SIDE (CHAT WINDOW) */}
        <Panel>
          <div className="h-full bg-slate-900/50 backdrop-blur-sm flex flex-col">
            {selectedUser ? <ChatContainer /> : <NoConversationPlaceholder />}
          </div>
        </Panel>
        </PanelGroup>
      </BorderAnimatedContainer>
    </div>
  );
}



// function  ChatPage() {
//   const { activeTab, selectedUser } = useChatStore();

//   return (
//     <div className='relative w-full max-w-6xl h-[800px]'>
//       <BorderAnimatedContainer>
//         {/* LEFT SIDE */}
//         <div className='w-56 bg-slate-800/50 backdrop-blur-sm flex flex-col'>
//           <ProfileHeader />
//           <ActiveTabSwitch />

//           <div className='flex-1 overflow-y-auto p-4 space-y-2'>
//             {activeTab === "chats" ? <ChatsList /> : <ContactList />}
//           </div>

//         </div>

//         {/* Right SIDE */}
//         <div className="flex-1 flex flex-col bg-slate-900/50 backdrop-blur-sm">
//           {selectedUser ? <ChatContainer /> : <NoConversationPlaceholder />}
//         </div>
//       </BorderAnimatedContainer>
//     </div>
//   )
// }

// export default ChatPage