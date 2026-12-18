import {NextRequest,NextResponse} from "next/server";
import {supabase} from "@/lib/supabase";
export async function POST(req:NextRequest){
 try{
  const body=await req.json();
  if(!body?.customer?.name||!body?.customer?.phone||!Array.isArray(body.items)||!body.items.length)
   return NextResponse.json({error:"Name, phone and at least one item are required."},{status:400});
  const record={customer_name:String(body.customer.name).slice(0,100),phone:String(body.customer.phone).slice(0,40),address:String(body.customer.address||"").slice(0,500),notes:String(body.customer.notes||"").slice(0,1000),fulfillment:body.fulfillment==="delivery"?"delivery":"pickup",items:body.items.map((x:any)=>({id:String(x.id),name:String(x.name),quantity:Math.max(1,Math.min(30,Number(x.quantity)||1)),unit_price:x.unit_price===null?null:Number(x.unit_price)})),total:Math.max(0,Number(body.total)||0),status:"pending"};
  if(supabase){const {data,error}=await supabase.from("orders").insert(record).select("id").single();if(error)throw error;return NextResponse.json({ok:true,orderId:data.id});}
  return NextResponse.json({ok:true,mode:"whatsapp-only",message:"Database not configured; continue through WhatsApp."});
 }catch(e:any){return NextResponse.json({error:e.message||"Could not create order."},{status:500});}
}
