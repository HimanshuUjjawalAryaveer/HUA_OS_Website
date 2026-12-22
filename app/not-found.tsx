import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
export default function NotFound() { return <div className="shell not-found"><span className="eyebrow">ERROR / 404</span><h1>This page isn't in the system map.</h1><p>The requested route may have moved, or its documentation has not been published yet.</p><div><Link href="/" className="button button-primary"><ArrowLeft size={15} /> Back home</Link><Link href="/docs" className="button button-secondary"><Search size={15} /> Browse documentation</Link></div></div>; }
