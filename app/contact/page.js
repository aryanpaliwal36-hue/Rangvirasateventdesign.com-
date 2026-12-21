import Enquiry from '@/components/Enquiry';
import {Head} from '@/components/Ui';
export const metadata={title:'Contact'};
export default function P(){return <div className="grid md:grid-cols-[1fr_2fr] gap-8 max-w-6xl mx-auto px-5 pb-10"><img src="/img/arch.jpg" alt="Floral urn and lanterns beside a carved arch" className="hidden md:block h-full w-full object-cover rounded-t-full"/><div><Head k="Inquiry" t="Plan Your Celebration with Us" s="Tell us about your day"/><Enquiry/></div></div>}
