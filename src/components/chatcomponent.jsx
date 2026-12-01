import { useRef,  useEffect } from 'react'
import {ChatMessage} from './Chatmassage';
import './chatcomponent.css';



 function ChatMassagecompo({ chatMassage }) {
  const chatMassageRaf = useRef(null);

  useEffect(() => {
    const continerElem = chatMassageRaf.current;

    if (continerElem) {
      continerElem.scrollTop = continerElem.scrollHeight;
    }
  }, [chatMassage]);

  return (
    <div
      className="chat-continer"
      ref={chatMassageRaf}
    >
      {chatMassage.map((chatmassage) => {
        return (
          <ChatMessage
            massage={chatmassage.massage}
            sender={chatmassage.sender}
            key={chatmassage.id}
          />
        );
      })}
    </div>
  );
}                      
  export default ChatMassagecompo    

