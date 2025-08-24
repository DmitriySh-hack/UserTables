import React from "react";
import { useState, useEffect, useCallback} from "react";
import { UserTable } from "./UserTable/UserTable.tsx";
import { User } from './types/allTypes';
import  Filter  from './Filter/Filter.tsx'
import {Loading} from './Loading/Loading.tsx'


const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filteredUsers, setFilterUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(15)
  const [isFiltered, setIsFiltered] = useState(false);

  useEffect(() => {
      const fetchUser = async() => {
          try{
            setLoading(true);

            const startTime = Date.now();
            const minLoading = 1500;

            const connect = await fetch(`https://randomuser.me/api/?results=${usersLoading}`);

            const data = await connect.json();

            const waitLoading = startTime - minLoading;
            if(waitLoading < minLoading){
              await new Promise(resolve => setTimeout(resolve, minLoading - waitLoading));
            }

            setUsers(data.results);
            setFilterUsers(data.results);
          }finally{
            setLoading(false);
          }
      };

      fetchUser();
  }, [usersLoading]);

  const filterUsers = useCallback((searchTerm: string) => {
    if(!searchTerm.trim()){
      setFilterUsers(users)
      setIsFiltered(false); // Сбрасываем флаг фильтра
      return
    }

    const filtered = users.filter(user => 
      `${user.name.first} ${user.name.last}`.toLowerCase().includes(searchTerm.toLowerCase())
    )
    
    setFilterUsers(filtered);
    setIsFiltered(true); // Устанавливаем флаг фильтра
  }, [users]) 
  
     if(loading) return <Loading/>;

  return (
    <div>
      <Filter onFilterChange={filterUsers}/>
      <div style={{padding: '15px'}}>
        Пользователей отобразить:
        <button onClick={() => {setUsersLoading(15)}}>15</button>
        <button onClick={() => {setUsersLoading(100)}}>100</button>
        <button onClick={() => {setUsersLoading(1000)}}>1000</button>
        <button onClick={() => {setUsersLoading(5000)}}>5000</button>
      </div>
      <UserTable users={filteredUsers} loading={loading} isFiltered={isFiltered}/>
    </div>
  );
}

export default App;
