export interface Title {
    id: string,
    title: string,
    desription: string
}

export interface UserInterface {
    id: number;
    fullname: string;
    englishName: string;
    title: Title;
    country: string;
    email: string;
    whatsapp: string;
    password: string;
    joinDate: string;
}