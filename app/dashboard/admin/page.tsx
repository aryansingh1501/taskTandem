import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {EmptyCard} from "@/components/site";
export default async function Admin(){const supabase=await createClient();const {data:{user}}=await supabase!.auth.getUser();const {data:profile}=await supabase!.from("profiles").select("role").eq("id",user!.id).single();if(profile?.role!=="admin")redirect("/dashboard");return <><div className="eyebrow">RESTRICTED ACCESS</div><h1 className="page-title">Admin console</h1><p className="muted">Privileged actions must be performed server-side and recorded in the audit log.</p><EmptyCard title="Operations console not configured" body="User moderation, expert review, category management, refunds and analytics will be available when their audited workflows are implemented."/></>}

