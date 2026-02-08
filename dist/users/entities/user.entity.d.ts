export declare enum UserRole {
    ADMIN = "admin",
    USER = "user"
}
export declare class User {
    id: string;
    email: string;
    password?: string;
    role: UserRole;
    fullName?: string;
    createdAt: Date;
    updatedAt: Date;
}
