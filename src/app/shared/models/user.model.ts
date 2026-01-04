import { Role } from './role.enum';

export interface User {
    id: string;
    email: string;
    name: string;
    role: Role;
    avatar?: string;
}
