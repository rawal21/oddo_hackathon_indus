export interface IProduct {
    id?: string;
    name : string ;
    price : number ;
    quantity : number ;
    available : "stock" | "out_of_stock";
    owner : string | undefined ;
    createdAt?: Date;
    updatedAt?: Date;
}
