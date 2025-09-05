export class CajaGenerica<T> {
    public contenido: T[] = [];
    
    public agregar(item:T):void {
        this.contenido.push(item)
    }
}
