'use client';
import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { services } from '@/lib/services';
import { ServiceCard } from './ui';
// The homepage lists every service: a compact tappable list on phones and tablets, compact cards on desktop.
export function Directory({home=false}:{home?:boolean}) {
 const [query,setQuery]=useState(''); const [category,setCategory]=useState('All services');
 const found=services.filter(s=>(category==='All services'||s.category===category)&&`${s.name} ${s.keywords} ${s.kannada}`.toLowerCase().includes(query.toLowerCase().trim()));
 const filtered=Boolean(query.trim())||category!=='All services';
 const visible=found;
 const homeList=home&&!filtered;
 return <div className="directory"><div className="directory-controls"><div className="search-box"><Search size={21}/><label className="sr-only" htmlFor={home?'home-search':'service-search'}>Search services in English or Kannada</label><input id={home?'home-search':'service-search'} type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try “birth”, “rent” or ಆದಾಯ"/>{query&&<button aria-label="Clear search" onClick={()=>setQuery('')}><X size={18}/></button>}</div><div className="filter-group" role="group" aria-label="Filter services">{['All services','Certificates','Documentation'].map(c=><button key={c} aria-pressed={category===c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{c}</button>)}</div></div><p className="results-label" role="status">{filtered?`${found.length} service${found.length===1?'':'s'} found`:`All ${services.length} services`}</p><div className={homeList?'service-grid home-grid':home?'service-grid compact-grid':'service-grid'}>{visible.map(s=><ServiceCard key={s.slug} service={s}/>)}</div>{found.length===0&&<div className="empty-state"><h3>No matching service yet</h3><p>Try a simpler word like birth, caste or rent. Or just message us. If it’s a document need in Bangalore, we’ll tell you whether we can help.</p><button className="button secondary" onClick={()=>{setQuery('');setCategory('All services');}}>Reset search</button></div>}<p className="fineprint">Prices shown are our fee for helping you. Government fees and delivery are separate, and we’ll confirm the full cost before any work begins.</p></div>;
}
