import Tag from "@/components/Tag";
import FeatureCard from "@/components/FeatureCartd";
import avatar1 from '@assets/images/avatar-lula-meyers.jpg'
import avatar2 from '@assets/images/avatar-owen-garcia.jpg'
import avatar3 from '@assets/images/avatar-florence-shaw.jpg'
import Image from "next/image";
import Avatar from "@/components/Avatar";
import Key from "@/components/Key";

const features = [
    "Asset Library",
    "Code Preview",
    "Flow Mode",
    "Smart Sync",
    "Auto Layout",
    "Fast Search",
    "Smart Guides",
];

export default function Features() {
    return <section className="24">
        <div></div>
        <div className="container">
             <div className="flex justify-center">
            <Tag>Features</Tag></div>
            <h2 className="text-6xl font-medium text-center mt-6 max-w-2xl mx-auto ">Where power meets <span className="text-lime-400">simplicity</span></h2>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-3 gap-8">
                <FeatureCard 
                className='md:col-span-2 lg:col-span-1'
                title="Real-time Collaboration" description="Work together seamlessly with conflict-free team editing" >
{/* <Image src={avatar1} alt="hello"/> */}
<div className="flex aspect-video items-center justify-center">
                    <Avatar className="-mr-7 z-10">
                        <Image src={avatar1} alt="avatar" className="rounded-full"></Image>
                    </Avatar>
                      <Avatar className="-mr-7 border-indigo-500 z-20">
                        <Image src={avatar2} alt="avatar" className="rounded-full"/>
                    </Avatar>
                      <Avatar className="-mr-7 border-orange-500 z-30">
                        <Image src={avatar3} alt="avatar" className="roundd-full"></Image>
                    </Avatar>
                    <Avatar className=" z-40 bg-lime-500  border-lime-300 text-neutral-900 inline-flex items-center justify-center ">
                        <div className="text-3xl text-center ">50+</div>
                    </Avatar>
                    </div>
                </FeatureCard>
                <FeatureCard
                className="md:col-span-2 lg:col-span-1"
                title="Interactive Protot ypying" description="Engage your clients with prototypes that reacts to user actions ">
                    <div className="aspect-video flex items-center justify-center">
                        <p className="text-4xl font-extrabold text-white/20 text-center">We&apos;ve achieved <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">incredible</span> growth this year</p>
                    </div>
                </FeatureCard>
                <FeatureCard 
                className="md:col-span-2
                lg:col-span-1
                lg:col-start-auto
                md:col-start-2"
                title="Keyboard quick actions" description="Powerfull commands to help you create designs more quickly">
                    <div className="aspect-video flex items-center justify-center gap-4">

                        <Key className="w-28">shift</Key>
                        <Key>alt</Key>
                        <Key>C</Key>

                    </div>
                </FeatureCard>
                

                
                 
            </div>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
                {features.map((feature) =>
                    (<div key={feature} className="bg-neutral-900 border border-white/10 inline-flex px-3 md:px-5 py-1.5 md:py-2 rounded-2xl gap-3 items-center">
                        <span className="bg-lime-400 text-neutral-950 size-5 rounded-full inline-flex items-center justify-center text-xl">&#10038;</span>
                        <span className="font-medium md:text-lg">{feature}</span></div>)
                )}
            </div>
        </div>
    </section>
}
