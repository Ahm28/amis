export interface MillsInterface {
    id: string;
    abbrevation: string;
    officePhone: string;
    millsName: string;
    continent: string;
    warehouse: string;
}

export interface DetailMillsInterface {
    abbrevation: string;
    officePhone: string;
    millsName: string;
    continent: 'asia' | 'europe' | 'north_america' | 'south_america' | 'africa' | 'oceania';
    warehouse: string;
    address: string;
    freightCost: string;
    contactPerson: ContactPersonInterface[];
}

export interface ContactPersonInterface {
    name: string;
    email: string;
    phone: string;
    whatsapp: string;
    zalo: string;
    wechat: string;
}