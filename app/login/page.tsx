"use client";
import Link from "next/link";
import {useActionState} from "react";
import {signIn, type ActionState} from "@/app/actions";
import {PageShell} from "@/components/site";
const initial:ActionState={};
export default function Login(){const [state,action,pending]=useActionState(signIn,initial);return <PageShell><section className="section"><div className="wrap" style={{maxWidth:570}}><div className="form-card"><div className="eyebrow">WELCOME BACK</div><h1 className="page-title">Sign in</h1><p className="muted">Continue to your TaskTandem dashboard.</p><form action={action}><div className="field"><label htmlFor="email">Email</label><input name="email" id="email" type="email" required autoComplete="email"/></div><div className="field"><label htmlFor="password">Password</label><input name="password" id="password" type="password" minLength={8} required autoComplete="current-password"/></div>{state.error&&<p role="alert" className="notice">{state.error}</p>}{state.success&&<p role="status" className="notice">{state.success}</p>}<button className="btn btn-dark" disabled={pending}>{pending?"Signing in…":"Sign in"}</button></form><p className="muted">New here? <Link className="textlink" href="/register">Create an account</Link> · <Link className="textlink" href="/reset-password">Forgot password?</Link></p></div></div></section></PageShell>}

