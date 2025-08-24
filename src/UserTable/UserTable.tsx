import React, { useState } from 'react'
import { User } from '../types/allTypes'
import {rebuildDate} from '../rebuilderDate.ts'
import  {Tooltip} from '../Tooltip/Tooltip.tsx'
import './UserTable.css'

interface UserTableProps{
    users: User[];
    loading: boolean;
    isFiltered?: boolean; 
}

export const UserTable: React.FC<UserTableProps> = ({users, loading, isFiltered = false}) => {
    const [tooltip, setTooltip] = useState<{isVisible: boolean, imageUrl: string, position: {x: number, y: number}}>({
        isVisible: false,
        imageUrl: '',
        position: {x: 0, y: 0}
    });

    const handleMouseEnter = (e: React.MouseEvent<HTMLImageElement>, imageUrl: string) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setTooltip({
            isVisible: true,
            imageUrl,
            position: {
                x: rect.left + rect.width + 10,
                y: rect.top
            }
        })
    }

    const handleMouseLeave = () => {
        setTooltip(prev => ({
            ...prev,
            isVisible: false
        }))
    }

    if(loading) { 
        return <div>Загрузка данных...</div>
    }

    if(isFiltered && users.length === 0){
        return <div>Пользователь не найден</div>
    }

    return(
        <div className="user-table-container">
            <table>
                <thead>
                    <tr>
                        <th>Name (first + last)</th>
                        <th>Picture(thumbnail)</th>
                        <th>Location (state + city)</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Registered date</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.login.uuid}>
                            <td>{`${user.name.first} ${user.name.last}`}</td>
                            <td>
                                <img
                                    src={user.picture.thumbnail}
                                    alt={`${user.name.first} ${user.name.last}`}
                                    className="user-thumbnail"
                                    onMouseEnter={(e) => handleMouseEnter(e, user.picture.large)}
                                    onMouseLeave={handleMouseLeave}
                                />
                            </td>
                            <td>{`${user.location.state} ${user.location.city}`}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>{rebuildDate(user.registered.date)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <Tooltip
                imageUrl={tooltip.imageUrl}
                position={tooltip.position}
                isVisible={tooltip.isVisible}
            />
        </div>
    )
}