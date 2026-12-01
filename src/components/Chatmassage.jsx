import robotimage from '../assets/robot.png';
import userimage from '../assets/user.png';
import './chatmassage.css';
 
 export function ChatMessage ( { massage, sender }){
        //const massage = props.massage;
        //const { massage, sender }= props;
        return(
          <div className=
           {sender==='user' ? 'chat-massage':'robot-massage'}>
            {sender === 'robot'&& (
              <img src= {robotimage}
              className="profile-image" />)
            }
             <div className="text-massage">
            {massage}
            </div>
            
          
           {sender==='user'&& (
             <img src={userimage}
             className="profile-image"/>)
           }
          
          </div>
        );
      }