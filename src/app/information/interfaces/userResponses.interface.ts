export interface LoggedInUser {
    id:        number;
    names:     string;
    lastNames: string;
    token:     string;
}
export interface UserInformation {
    id:           number;
    idNumber:     string;
    names:        string;
    lastNames:    string;
    dateBirth:    Date;
    idCatCountry: number;
    idCatState:   number;
    idCatCity:    number;
    phoneNumber:  string;
    email:        string;
    idCatStatus:  number;
}
export interface UserByIdNumber {
    id:           number;
    names:        string;
    lastNames:    string;
}