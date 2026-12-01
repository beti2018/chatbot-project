import { useState} from 'react';
import {chatbot} from 'supersimpledev';
import './chatinput.css';


export function ChatInput({ chatMassage, setChatMassage }) {
      const [inputText, setInput] = useState('');

         function saveinput(event) {
          setInput(event.target.value);
         }

        function sendMassage() {
          const newchatmassages=[
         ...chatMassage,
        {
        massage: inputText,
        sender: 'user',
        id: crypto.randomUUID()
        }
        ];
       setChatMassage(newchatmassages);


       const response = chatbot.getResponse(inputText);
       setChatMassage([
         ...newchatmassages,
        {
        massage: response,
        sender: 'robot',
        id: crypto.randomUUID()
        }
        ]);
      setInput('');
   }

   return (
     <div className="input-continer">
      <input
        placeholder="Send a message to chatbot"
        size="30"
        value={inputText}
        onChange={saveinput}
        className="send-input"
      />

      <button onClick={sendMassage}
      className="send-buttn" >
        send
      </button>
    </div>
   );
}
