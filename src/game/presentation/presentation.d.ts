export const W:number,H:number;
export function assetPaths(layouts:any):string[];
export class Presentation {constructor(ctx:CanvasRenderingContext2D,images:Record<string,CanvasImageSource>,layouts:any); draw():void; tick(t:number):void; down(x:number,y:number):void;move(x:number,y:number):void;up(x:number,y:number):void;wheel(dx:number):void;cancelPointer():void;}
