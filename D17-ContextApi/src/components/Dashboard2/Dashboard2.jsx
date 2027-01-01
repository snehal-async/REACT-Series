import axios from 'axios';
import React, { useEffect, useState } from 'react'
import UserList from './UserList';

const Dashboard2 = () => {

  const [user, setUser] = useState([])

  let fetchUserData = async () => {
    let user = await axios.get('https://fakestoreapi.com/users');
    setUser(user.data);
    console.log(user);
  }

  useEffect(() => {
    fetchUserData();
  
  }, []);


  let handleUserDelte = (user_id) =>{
    let filterUsers = user.filter ((elem) => elem.id !== user_id);
    setUser(filterUsers);
  }
  
  return (
    <div >
      <h1 className='text-fuchsia-700 text-4xl'>User Data</h1>
      <div>
        {user.map((elem)=>{
          return <UserList 
          key={elem.id}
          handleUserDelte={handleUserDelte}
          user = {elem} />
        })}
      </div>

      </div>
  )
}

export default Dashboard2