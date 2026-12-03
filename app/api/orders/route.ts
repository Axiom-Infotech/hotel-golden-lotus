import {getDb} from '../../../db';
import {orders} from '../../../db/schema';
import {menu} from '../../../lib/menu';
import {z} from 'zod';
import {desc,eq} from 'drizzle-orm';
export const dynamic='force-dynamic';
// This review site is owner-private. Configure staff authorization before public launch.
export async function GET(){try{return Response.json(await getDb().select().from(orders).orderBy(desc(orders.createdAt)).limit(200));}catch{return Response.json({error:'Orders could not be loaded. Please try again.'},{status:503});}}
export async function POST(request:Request){
 try {
 const b=z.object({name:z.string().trim().min(1).max(100),phone:z.string().regex(/^\d{10}$/),fulfillment:z.enum(['Pickup','Delivery']),address:z.string().max(500).optional(),notes:z.string().max(500).optional(),items:z.array(z.object({id:z.string(),qty:z.number().int().min(1).max(20)})).min(1).max(30)}).parse(await request.json());
 if(typeof b.name!=='string'||!b.name.trim()||b.name.length>100||typeof b.phone!=='string'||!/^\d{10}$/.test(b.phone)||!['Pickup','Delivery'].includes(b.fulfillment)||!Array.isArray(b.items)||!b.items.length||b.items.length>30) return Response.json({error:'Please check your name, 10-digit phone number and basket.'},{status:400});
 if(b.fulfillment==='Delivery'&&(typeof b.address!=='string'||b.address.trim().length<10))return Response.json({error:'Please enter your full delivery address.'},{status:400});
 const items=b.items.map((i:{id:string;qty:number})=>{const dish=menu.find(d=>d.id===i.id);if(!dish||!Number.isInteger(i.qty)||i.qty<1||i.qty>20)throw Error('Invalid item');return {id:dish.id,name:dish.name,price:dish.price,qty:i.qty};});
 const total=items.reduce((sum:number,i:{price:number;qty:number})=>sum+i.price*i.qty,0);
 const id=crypto.randomUUID();
 await getDb().insert(orders).values({id,name:b.name.trim(),phone:b.phone,fulfillment:b.fulfillment,address:String(b.address||'').slice(0,500),notes:String(b.notes||'').slice(0,500),items:JSON.stringify(items),total,status:'New',createdAt:new Date().toISOString()});
 return Response.json({id,total},{status:201});
 }catch{return Response.json({error:'Your order could not be saved. Please try again.'},{status:400});}
}
export async function PATCH(request:Request){try{const {id,status}=z.object({id:z.string(),status:z.enum(['New','Preparing','Ready','Completed','Cancelled'])}).parse(await request.json());if(!['New','Preparing','Ready','Completed','Cancelled'].includes(status)||typeof id!=='string')return Response.json({error:'Invalid status'},{status:400});const updated=await getDb().update(orders).set({status}).where(eq(orders.id,id)).returning({id:orders.id});if(!updated.length)return Response.json({error:'Order not found'},{status:404});return Response.json({ok:true});}catch{return Response.json({error:'Status could not be updated.'},{status:503});}}
