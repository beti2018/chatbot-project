import { useState } from 'react'
import './App.css'
import {ChatInput} from './components/chatinput';
import ChatMassagecompo from './components/chatcomponent';
     

  function App() {
  
        
        const [chatMassage,setChatMassage]= useState([{
          massage:'hello chatbot',
          sender:'user',
          id:'id1'
        },
        {
          massage:'Hello! How can I help you?',
          sender:'robot',
          id:'id2'
        },
        
        {
           massage:'can you get me todays date',  
           sender:'user',
           id:'id3'
        },{
          massage:'Sure! You got tails',
          sender:'robot',
          id:'id4'
        }
      ]);
        //const chatMassage =arry[0];
        //const setChatMassage =arry[1]; 
        //const [chatMassage,setChatMassage]= arry;

    
       return(
        
        <div className="all-continer">
         
         <ChatMassagecompo
         chatMassage={chatMassage}
         />
          <ChatInput
         chatMassage={chatMassage}
         setChatMassage={setChatMassage}
         />
        </div>
      );
      }

      

export default App
