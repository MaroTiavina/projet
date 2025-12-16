export interface Establishment {
    id: number;
    name: string;
    category: 'Université' | 'Institut' | 'Centre de formation' | 'Ecole';
    description: string;
    phone: string;
    imageUrl: string;
}
