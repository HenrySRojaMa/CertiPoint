export interface Dialog {
    success: boolean;
    message: string;
}

export interface Response<T> {
    code:    string;
    message: string;
    data:    T;
}

export interface CatalogItem {
    id:       number;
    name:     string;
    code:     string;
    idParent: number | null;
    subItems: CatalogItem[];
}

export interface Option {
    idOption:   number;
    optionName: string;
    route?:     string;
    idParent:   number;
    icon?:      string;
    actions:    Action[];
    subOptions: Option[];
}

export interface Action {
    idAction:   number;
    actionName: string;
    actionCode: string;
}
