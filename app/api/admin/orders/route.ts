import {NextRequest,NextResponse} from "next/server";
import {supabase} from "@/lib/supabase";
function authorized(req:NextRequest){return !!process.env.ADMIN_API_KEY&&req.headers.get("x-admin-key")===process.env.ADMIN_API_KEY;}
export async function GET(req:NextRequest){
 if(!authorized(req))return NextResponse.json({error:"Unauthorized"},{status:401});
 if(!supabase)return NextResponse.json({error:"Configure Supabase first."},{status:503});
 const {data,error}=await supabase.from("orders").select("*").order("created_at",{ascending:false}).limit(100);
 if(error)return NextResponse.json({error:error.message},{status:500});
 return NextResponse.json({orders:data});
}
export async function PATCH(req:NextRequest){
 if(!authorized(req))return NextResponse.json({error:"Unauthorized"},{status:401});
 if(!supabase)return NextResponse.json({error:"Configure Supabase first."},{status:503});
 const {id,status}=await req.json();const allowed=["pending","confirmed","preparing","ready","completed","cancelled"];
 if(!id||!allowed.includes(status))return NextResponse.json({error:"Invalid order or status."},{status:400});
 const {error}=await supabase.from("orders").update({status}).eq("id",id);
 if(error)return NextResponse.json({error:error.message},{status:500});
 return NextResponse.json({ok:true});
}
