import React, { use, useState } from 'react';

const Users = ({usersPromise}) => {
    const initialusers = use(usersPromise);
    const [users,setUser] = useState(initialusers)
    console.log(users);

    const handleSubmit = e =>{
        e.preventDefault();
const name = e.target.name.value
const email = e.target.email.value
const user = {name,email}

fetch('http://localhost:3000/users', {
    method:'POST',
    headers:{
        'Content-type': 'application/json'
    },
    body:JSON.stringify(user)
}).then(res =>res.json())
.then(data =>{
    console.log('new users from server', data);
    const newUsers = [...users,data];
   setUser(newUsers);
   e.target.reset();
    
})

    }
    
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name='name' />
                <br />
                <input type="email" name='email' />
                <br />
                <button>Submited</button>
            </form>
            {
                users.map(user => <p key={user.id}>{user.name}: {user.email}</p>)
            }
        </div>
    );
};

export default Users;