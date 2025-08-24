export interface UserName {
    first: string;
    last: string;
}

export interface UserPicture {
    large: string;
    medium: string;
    thumbnail: string;
}

export interface UserLocation {
    state: string;
    city: string;
}

export interface UserRegDate{
    date: string;
}

export interface UserLogin{
    uuid: string;
}

export interface User{
    name: UserName;
    picture: UserPicture;
    location: UserLocation;
    email: string;
    phone: string;
    registered: UserRegDate;
    login: UserLogin;
}