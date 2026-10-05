export interface SetInstitutionRequest {
    id:                number;
    idNumber:          string;
    businessName:      string;
    ubication:         string;
    idCatCountry:      number;
    idCatState:        number;
    idCatCity:         number;
    contactNumber:     string;
    contactEmail:      string;
    formationDate:     string;
    logo:              string;
    iso:               string;
    overview:          string;
    menuColor:         string;
    backgroundColor:   string;
    inputColor:        string;
    textColor:         string;
    okButtonColor:     string;
    cancelButtonColor: string;
}
export interface setInstitutionMember{
    idUser:       number
    names:        string;
    lastNames:    string;
}