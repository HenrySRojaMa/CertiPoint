export interface LoginRequest {
    idNumber: string;
    password: string;
}
export interface SetUserRquest {
    id?:           number;
    idNumber:      string;
    names:         string;
    lastNames:     string;
    dateBirth?:    Date;
    idCatCountry?: number;
    idCatState?:   number;
    idCatCity?:    number;
    phoneNumber?:  string;
    email:         string;
    password?:     string;
}
