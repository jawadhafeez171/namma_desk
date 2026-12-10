import Link from 'next/link';
import { PageHeading } from '@/components/ui';
export default function NotFound(){return <div className="container page"><PageHeading title="Page not found">This page doesn’t exist. Find your document in the list of services.</PageHeading><Link prefetch={false} href="/services/" className="btn btn-primary">See all services</Link></div>;}
