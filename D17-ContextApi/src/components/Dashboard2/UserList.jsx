import axios from 'axios'
import React, { useState } from 'react'
import { useEffect } from 'react';

const UserList = ({user}) => {

  
  return (
    <div>{user.name.firstname}</div>
  )
}

export default UserList