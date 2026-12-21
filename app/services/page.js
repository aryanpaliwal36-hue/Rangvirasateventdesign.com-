import {Head,Cards,Cta} from '@/components/Ui';
import {services} from '@/lib/data';
export const metadata={title:'Services'};
export default function P(){return <><Head k="Services" t="What We Design" s="From the mandap to the last lamp"/><Cards items={services}/><Cta>Enquire now</Cta></>}
