export interface IBlogForm {
    title: string;
    description: string;
    time: string;
}

export interface IBlog {
    id: string;
    title: string;
    description: string;
    time: string;
}

export interface IBlogAPI {
    [key: string]: IBlogForm;
}